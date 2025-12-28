import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/db';
import { downloadFile } from '@/lib/s3';
import mammoth from 'mammoth';

export const dynamic = 'force-dynamic';

async function extractTextFromFile(url: string, fileType: string): Promise<string> {
  try {
    const response = await fetch(url);
    const buffer = await response.arrayBuffer();

    if (fileType === 'application/pdf') {
      // For PDF, we'll send it directly to LLM
      return '';
    } else if (fileType === 'application/vnd.openxmlformats-officedocument.presentationml.presentation') {
      // For PPTX, extract text using mammoth
      try {
        const result = await mammoth.extractRawText({ buffer: Buffer.from(buffer) });
        return result?.value || '';
      } catch (err) {
        console.error('Mammoth extraction failed:', err);
        return '';
      }
    }

    return '';
  } catch (error) {
    console.error('Text extraction error:', error);
    return '';
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any)?.id;
    const { pitchDeckId } = await request.json();

    if (!pitchDeckId) {
      return NextResponse.json({ error: 'Pitch deck ID required' }, { status: 400 });
    }

    // Fetch pitch deck
    const pitchDeck = await prisma.pitchDeck.findUnique({
      where: { id: pitchDeckId, userId },
    });

    if (!pitchDeck) {
      return NextResponse.json({ error: 'Pitch deck not found' }, { status: 404 });
    }

    // Get signed URL for file
    const fileUrl = await downloadFile(pitchDeck.cloud_storage_path);

    // Prepare messages for LLM
    let messages: any[] = [];

    if (pitchDeck.fileType === 'application/pdf') {
      // For PDF, send as base64 data URI
      const fileResponse = await fetch(fileUrl);
      const fileBuffer = await fileResponse.arrayBuffer();
      const base64String = Buffer.from(fileBuffer).toString('base64');

      messages = [
        {
          role: 'user',
          content: [
            {
              type: 'file',
              file: {
                filename: pitchDeck.fileName,
                file_data: `data:application/pdf;base64,${base64String}`,
              },
            },
            {
              type: 'text',
              text: `Analyze this pitch deck comprehensively across 10 key criteria that investors care about. Provide a detailed analysis in JSON format.

Please respond in JSON format with the following structure:
{
  "overallScore": <number 1-100>,
  "problemStatementScore": <number 1-100>,
  "solutionScore": <number 1-100>,
  "marketSizeScore": <number 1-100>,
  "businessModelScore": <number 1-100>,
  "competitiveAdvantageScore": <number 1-100>,
  "teamScore": <number 1-100>,
  "financialsScore": <number 1-100>,
  "tractionScore": <number 1-100>,
  "designScore": <number 1-100>,
  "callToActionScore": <number 1-100>,
  "problemStatementFeedback": "<detailed feedback string>",
  "solutionFeedback": "<detailed feedback string>",
  "marketSizeFeedback": "<detailed feedback string>",
  "businessModelFeedback": "<detailed feedback string>",
  "competitiveAdvantageFeedback": "<detailed feedback string>",
  "teamFeedback": "<detailed feedback string>",
  "financialsFeedback": "<detailed feedback string>",
  "tractionFeedback": "<detailed feedback string>",
  "designFeedback": "<detailed feedback string>",
  "callToActionFeedback": "<detailed feedback string>",
  "generalSuggestions": "<overall summary and top 5 actionable suggestions>"
}

Score each criterion from 1-100 based on clarity, completeness, and investor appeal. Provide specific, actionable feedback for each criterion. The overall score should be a weighted average.

Respond with raw JSON only. Do not include code blocks, markdown, or any other formatting.`,
            },
          ],
        },
      ];
    } else {
      // For PPTX, extract text first
      const extractedText = await extractTextFromFile(fileUrl, pitchDeck.fileType);

      messages = [
        {
          role: 'user',
          content: `Here is the content from a pitch deck presentation:

${extractedText}

Analyze this pitch deck comprehensively across 10 key criteria that investors care about. Provide a detailed analysis in JSON format.

Please respond in JSON format with the following structure:
{
  "overallScore": <number 1-100>,
  "problemStatementScore": <number 1-100>,
  "solutionScore": <number 1-100>,
  "marketSizeScore": <number 1-100>,
  "businessModelScore": <number 1-100>,
  "competitiveAdvantageScore": <number 1-100>,
  "teamScore": <number 1-100>,
  "financialsScore": <number 1-100>,
  "tractionScore": <number 1-100>,
  "designScore": <number 1-100>,
  "callToActionScore": <number 1-100>,
  "problemStatementFeedback": "<detailed feedback string>",
  "solutionFeedback": "<detailed feedback string>",
  "marketSizeFeedback": "<detailed feedback string>",
  "businessModelFeedback": "<detailed feedback string>",
  "competitiveAdvantageFeedback": "<detailed feedback string>",
  "teamFeedback": "<detailed feedback string>",
  "financialsFeedback": "<detailed feedback string>",
  "tractionFeedback": "<detailed feedback string>",
  "designFeedback": "<detailed feedback string>",
  "callToActionFeedback": "<detailed feedback string>",
  "generalSuggestions": "<overall summary and top 5 actionable suggestions>"
}

Score each criterion from 1-100 based on clarity, completeness, and investor appeal. Provide specific, actionable feedback for each criterion. The overall score should be a weighted average.

Respond with raw JSON only. Do not include code blocks, markdown, or any other formatting.`,
        },
      ];
    }

    // Call LLM API with streaming
    const llmResponse = await fetch('https://apps.abacus.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.ABACUSAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        messages,
        stream: true,
        max_tokens: 4000,
        response_format: { type: 'json_object' },
      }),
    });

    if (!llmResponse.ok) {
      throw new Error('LLM API request failed');
    }

    const stream = new ReadableStream({
      async start(controller) {
        const reader = llmResponse.body?.getReader();
        if (!reader) {
          controller.error(new Error('No response reader'));
          return;
        }

        const encoder = new TextEncoder();
        const decoder = new TextDecoder();
        let buffer = '';
        let partialRead = '';

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            partialRead += decoder.decode(value, { stream: true });
            let lines = partialRead.split('\n');
            partialRead = lines.pop() || '';

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6);
                if (data === '[DONE]') {
                  // Parse and save the analysis
                  try {
                    const analysis = JSON.parse(buffer);

                    // Save to database
                    await prisma.analysis.create({
                      data: {
                        pitchDeckId,
                        overallScore: analysis.overallScore || 0,
                        problemStatementScore: analysis.problemStatementScore || 0,
                        solutionScore: analysis.solutionScore || 0,
                        marketSizeScore: analysis.marketSizeScore || 0,
                        businessModelScore: analysis.businessModelScore || 0,
                        competitiveAdvantageScore: analysis.competitiveAdvantageScore || 0,
                        teamScore: analysis.teamScore || 0,
                        financialsScore: analysis.financialsScore || 0,
                        tractionScore: analysis.tractionScore || 0,
                        designScore: analysis.designScore || 0,
                        callToActionScore: analysis.callToActionScore || 0,
                        problemStatementFeedback: analysis.problemStatementFeedback || '',
                        solutionFeedback: analysis.solutionFeedback || '',
                        marketSizeFeedback: analysis.marketSizeFeedback || '',
                        businessModelFeedback: analysis.businessModelFeedback || '',
                        competitiveAdvantageFeedback: analysis.competitiveAdvantageFeedback || '',
                        teamFeedback: analysis.teamFeedback || '',
                        financialsFeedback: analysis.financialsFeedback || '',
                        tractionFeedback: analysis.tractionFeedback || '',
                        designFeedback: analysis.designFeedback || '',
                        callToActionFeedback: analysis.callToActionFeedback || '',
                        generalSuggestions: analysis.generalSuggestions || '',
                      },
                    });

                    // Update usage count
                    await prisma.subscription.updateMany({
                      where: { userId },
                      data: {
                        analysesUsedThisMonth: {
                          increment: 1,
                        },
                      },
                    });

                    const finalData = JSON.stringify({
                      status: 'completed',
                      result: analysis,
                    });
                    controller.enqueue(encoder.encode(`data: ${finalData}\n\n`));
                  } catch (err) {
                    console.error('Analysis save error:', err);
                    const errorData = JSON.stringify({
                      status: 'error',
                      message: 'Failed to save analysis',
                    });
                    controller.enqueue(encoder.encode(`data: ${errorData}\n\n`));
                  }
                  controller.close();
                  return;
                }

                try {
                  const parsed = JSON.parse(data);
                  buffer += parsed.choices?.[0]?.delta?.content || '';

                  // Send progress update
                  const progressData = JSON.stringify({
                    status: 'processing',
                    message: 'Analyzing...',
                  });
                  controller.enqueue(encoder.encode(`data: ${progressData}\n\n`));
                } catch (e) {
                  // Skip invalid JSON
                }
              }
            }
          }
        } catch (error) {
          console.error('Stream error:', error);
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    });
  } catch (error: any) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: error?.message || 'Analysis failed' },
      { status: 500 }
    );
  }
}