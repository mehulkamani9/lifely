'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Upload, FileText, Calendar } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useLabsStore } from '@/lib/stores';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function LabUploadPage() {
  const router = useRouter();
  const { addLabResult } = useLabsStore();
  const [fileName, setFileName] = useState<string>('');
  const [testName, setTestName] = useState<string>('');
  const [testDate, setTestDate] = useState<string>('');
  const [testType, setTestType] = useState<'blood' | 'urine' | 'stool' | 'imaging' | 'other'>('blood');
  const [isUploading, setIsUploading] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fileName || !testName || !testDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsUploading(true);

    // Simulate upload
    setTimeout(() => {
      addLabResult({
        testDate: new Date(testDate).toISOString(),
        testName,
        testType,
        fileName,
        markers: [], // Empty for now - will be parsed
        tags: ['uploaded'],
      });

      toast.success('Lab report uploaded successfully!');
      setIsUploading(false);
      router.push(ROUTES.MORE_LABS);
    }, 1000);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="flex items-center gap-3">
        <Link href={ROUTES.MORE_LABS}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Upload Report</h1>
          <p className="text-sm text-muted-foreground">PDF or image files</p>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* File Upload */}
        <div className="space-y-2">
          <Label htmlFor="file">Report File *</Label>
          <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
            <input
              type="file"
              id="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileSelect}
              className="hidden"
            />
            <label htmlFor="file" className="cursor-pointer">
              <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              {fileName ? (
                <div>
                  <p className="font-medium mb-1">{fileName}</p>
                  <p className="text-xs text-muted-foreground">Click to change</p>
                </div>
              ) : (
                <div>
                  <p className="font-medium mb-1">Click to upload file</p>
                  <p className="text-xs text-muted-foreground">PDF, JPG, or PNG (max 10MB)</p>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Test Name */}
        <div className="space-y-2">
          <Label htmlFor="testName">Test Name *</Label>
          <Input
            id="testName"
            placeholder="e.g., Complete Blood Count"
            value={testName}
            onChange={(e) => setTestName(e.target.value)}
            required
          />
        </div>

        {/* Test Date */}
        <div className="space-y-2">
          <Label htmlFor="testDate">Test Date *</Label>
          <Input
            id="testDate"
            type="date"
            value={testDate}
            onChange={(e) => setTestDate(e.target.value)}
            required
          />
        </div>

        {/* Test Type */}
        <div className="space-y-2">
          <Label htmlFor="testType">Test Type *</Label>
          <Select value={testType} onValueChange={(value: any) => setTestType(value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="blood">Blood Test</SelectItem>
              <SelectItem value="urine">Urine Test</SelectItem>
              <SelectItem value="stool">Stool Test</SelectItem>
              <SelectItem value="imaging">Imaging</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Submit */}
        <Button type="submit" className="w-full" disabled={isUploading}>
          {isUploading ? 'Uploading...' : 'Upload Report'}
        </Button>
      </form>

      {/* Info */}
      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
          After Upload
        </h3>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          Your counselor will review the results and add notes. You'll be notified when the review is complete.
        </p>
      </div>
    </div>
  );
}
