'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Upload, FileText, Loader2, CheckCircle } from 'lucide-react';

type UploadDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function UploadDialog({ open, onOpenChange }: UploadDialogProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [pitchDeckId, setPitchDeckId] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Validate file type
      const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'];
      if (!validTypes.includes(selectedFile.type)) {
        toast({
          title: 'Invalid file type',
          description: 'Please upload a PDF or PPTX file',
          variant: 'destructive',
        });
        return;
      }

      // Validate file size (20MB)
      if (selectedFile.size > 20 * 1024 * 1024) {
        toast({
          title: 'File too large',
          description: 'Maximum file size is 20MB',
          variant: 'destructive',
        });
        return;
      }

      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setProgress(10);

    try {
      const formData = new FormData();
      formData.append('file', file);

      setProgress(30);

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const error = await uploadResponse.json();
        throw new Error(error?.error || 'Upload failed');
      }

      const { pitchDeckId: deckId } = await uploadResponse.json();
      setPitchDeckId(deckId);
      setProgress(50);
      setUploading(false);
      setAnalyzing(true);

      // Start analysis
      const analysisResponse = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pitchDeckId: deckId }),
      });

      if (!analysisResponse.ok) {
        throw new Error('Analysis failed');
      }

      const reader = analysisResponse.body?.getReader();
      const decoder = new TextDecoder();
      let partialRead = '';

      if (!reader) throw new Error('No response reader');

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
              setProgress(100);
              setAnalyzing(false);

              toast({
                title: 'Success!',
                description: 'Your pitch deck has been analyzed',
              });

              setTimeout(() => {
                router.push(`/analysis/${deckId}`);
                router.refresh();
              }, 500);
              return;
            }

            try {
              const parsed = JSON.parse(data);
              if (parsed?.status === 'processing') {
                setProgress((prev) => Math.min(prev + 2, 95));
              } else if (parsed?.status === 'completed') {
                setProgress(100);
                setAnalyzing(false);

                toast({
                  title: 'Success!',
                  description: 'Your pitch deck has been analyzed',
                });

                setTimeout(() => {
                  router.push(`/analysis/${deckId}`);
                  router.refresh();
                }, 500);
                return;
              } else if (parsed?.status === 'error') {
                throw new Error(parsed?.message || 'Analysis failed');
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    } catch (error: any) {
      console.error('Upload/analysis error:', error);
      toast({
        title: 'Error',
        description: error?.message || 'Something went wrong',
        variant: 'destructive',
      });
      setUploading(false);
      setAnalyzing(false);
    }
  };

  const handleClose = () => {
    if (!uploading && !analyzing) {
      setFile(null);
      setProgress(0);
      setPitchDeckId(null);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload Pitch Deck</DialogTitle>
          <DialogDescription>
            Upload your pitch deck in PDF or PPTX format (max 20MB)
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {!file && !uploading && !analyzing && (
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept=".pdf,.pptx"
                onChange={handleFileChange}
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm font-medium mb-1">Click to upload</p>
                <p className="text-xs text-muted-foreground">PDF or PPTX up to 20MB</p>
              </label>
            </div>
          )}

          {file && !uploading && !analyzing && (
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-3">
                <FileText className="w-8 h-8 text-blue-600" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
            </div>
          )}

          {(uploading || analyzing) && (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2">
                {analyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                    <span className="text-sm font-medium">Analyzing your pitch deck...</span>
                  </>
                ) : (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                    <span className="text-sm font-medium">Uploading...</span>
                  </>
                )}
              </div>
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-center text-muted-foreground">
                {progress}% complete
              </p>
            </div>
          )}

          {!uploading && !analyzing && file && (
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setFile(null)} className="flex-1">
                Change File
              </Button>
              <Button
                onClick={handleUpload}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600"
              >
                Upload & Analyze
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}