import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Loader2, 
  Eye, 
  AlertCircle 
} from 'lucide-react';
import { mockUploadedDocuments } from '../data/mockData';
import type { UploadedDocument } from '../data/mockData';
import { supabase } from '../lib/supabase';

interface UploadCenterProps {
  onSelectDocument: (doc: UploadedDocument) => void;
  onNavigate: (page: string) => void;
}

export const UploadCenter: React.FC<UploadCenterProps> = ({ onSelectDocument, onNavigate }) => {
  const [documents, setDocuments] = useState<UploadedDocument[]>(mockUploadedDocuments);
  const [uploadingFile, setUploadingFile] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragOver, setIsDragOver] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 5000);
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      console.log('File selected:', file.name, 'Size:', file.size);
      uploadFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      console.log('File selected via drop:', file.name, 'Size:', file.size);
      uploadFile(file);
    }
  };

  const uploadFile = async (file: File) => {
    const name = file.name;
    const size = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    
    setUploadingFile(name);
    setUploadProgress(10); // Show some progress

    console.log('Upload started for:', name);

    const filePath = `${Date.now()}_${name.replace(/[^a-zA-Z0-9.\-_]/g, '')}`;

    try {
      // 4. Ensure upload function is supabase.storage.from('trade-documents').upload(filePath, file)
      const { data, error } = await supabase.storage
        .from('trade-documents')
        .upload(filePath, file);

      if (error) {
        console.error('Upload error details:', error);
        throw error;
      }

      setUploadProgress(100);
      console.log('Upload success! File uploaded to:', data?.path);
      console.log('Generated file path:', filePath);
      
      showToast('File uploaded successfully to Storage!', 'success');

      // 6. Confirm upload completes before database insert
      // Adding it to local documents array as DB insert simulation
      const newDoc: UploadedDocument = {
        id: `DOC-${Date.now()}`,
        name,
        type: name.toLowerCase().includes('po') ? 'Purchase Order' : 
              name.toLowerCase().includes('inv') ? 'Invoice' : 'Customs Document',
        size,
        date: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: 'Completed',
        complianceScore: Math.floor(Math.random() * 25) + 75,
        extractedInfo: {
          companyName: 'Apex Industrial Equipment Ltd.',
          invoiceNumber: 'INV-44109',
          amount: '512,000.00',
          currency: 'USD',
          taxId: 'US-102938475',
          country: 'United States',
          invoiceDate: '2026-06-06',
          aiSummary: 'Successfully parsed newly uploaded customs trade invoice. Verified supplier legitimacy and HTS code matches descriptions. Compliance score is stable.'
        }
      };

      setDocuments((prevDocs) => [newDoc, ...prevDocs]);
      
    } catch (err: any) {
      console.error('Upload error:', err);
      showToast(`Upload failed: ${err.message || 'Unknown error'}`, 'error');
    } finally {
      setTimeout(() => setUploadingFile(null), 1000); // Give time for user to see 100%
    }
  };

  const viewDocIntel = (doc: UploadedDocument) => {
    if (doc.status === 'Completed') {
      onSelectDocument(doc);
      onNavigate('doc-intelligence');
    }
  };

  return (
    <div className="flex flex-col gap-lg animate-fadeIn relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className={`fixed top-4 right-4 p-4 rounded shadow-lg z-50 text-white font-body-md animate-fadeIn ${toastMessage.type === 'success' ? 'bg-secondary' : 'bg-error'}`}>
          {toastMessage.text}
        </div>
      )}

      {/* Title */}
      <div>
        <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold">Document Upload Center</h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">
          Upload commercial invoices, customs entries, packing lists, and purchase orders for real-time risk check.
        </p>
      </div>

      {/* Upload Dropzone */}
      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`glass-card rounded-xl p-xl flex flex-col items-center justify-center border-2 border-dashed transition-all text-center relative overflow-hidden ${
          isDragOver ? 'border-primary bg-primary/5 scale-[0.99]' : 'border-white/10 hover:border-primary/20'
        }`}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept=".pdf,.xlsx,.csv,.png,.jpg,.doc,.docx"
        />
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-md">
          <UploadCloud size={32} />
        </div>
        <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">
          Drag & Drop files here or <span onClick={triggerFileSelect} className="text-primary hover:underline cursor-pointer">browse</span>
        </h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[450px] mb-md">
          Supports PDF, JPG, PNG, DOCX, XLSX, and CSV. Securely encrypted and processed by TRADESPHERE OCR engine.
        </p>

        {/* Uploading State Overlay */}
        {uploadingFile && (
          <div className="absolute inset-0 bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center p-xl z-10 animate-fadeIn">
            <Loader2 className="text-primary animate-spin mb-md" size={36} />
            <h4 className="font-headline-md text-headline-md text-on-surface mb-xs">Uploading File...</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-md truncate max-w-[384px]">{uploadingFile}</p>
            <div className="w-64 h-2 bg-surface-container rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-tertiary transition-all duration-150" 
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <span className="font-label-sm text-label-sm text-primary mt-sm">{uploadProgress}%</span>
          </div>
        )}
      </div>

      {/* Recent Uploads Table */}
      <div className="glass-card rounded-xl p-lg flex flex-col">
        <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Recent Uploads</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 pb-sm">
                <th className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider py-sm">File Name</th>
                <th className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider py-sm">Type</th>
                <th className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider py-sm">Size</th>
                <th className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider py-sm">Upload Date</th>
                <th className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider py-sm">Status</th>
                <th className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider py-sm text-center">Score</th>
                <th className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider py-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-md pr-md">
                    <div className="flex items-center gap-sm">
                      <FileText size={18} className="text-on-surface-variant" />
                      <span className="font-body-md text-body-md text-on-surface font-medium truncate max-w-[320px]">{doc.name}</span>
                    </div>
                  </td>
                  <td className="py-md pr-md">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">{doc.type}</span>
                  </td>
                  <td className="py-md pr-md">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">{doc.size}</span>
                  </td>
                  <td className="py-md pr-md">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">{doc.date}</span>
                  </td>
                  <td className="py-md pr-md">
                    <span className={`flex items-center gap-xs font-label-sm text-label-sm ${
                      doc.status === 'Completed' ? 'text-tertiary' :
                      doc.status === 'Analyzing' ? 'text-secondary' : 'text-error'
                    }`}>
                      {doc.status === 'Completed' && <CheckCircle2 size={14} />}
                      {doc.status === 'Failed' && <XCircle size={14} />}
                      {doc.status === 'Analyzing' && <Loader2 size={14} className="animate-spin" />}
                      {doc.status}
                    </span>
                  </td>
                  <td className="py-md pr-md text-center">
                    {doc.status === 'Completed' ? (
                      <span className={`font-label-md text-label-md px-2 py-0.5 rounded ${
                        (doc.complianceScore || 0) >= 90 ? 'bg-tertiary/10 text-tertiary' : 
                        (doc.complianceScore || 0) >= 80 ? 'bg-secondary/10 text-secondary' : 'bg-error/10 text-error'
                      }`}>
                        {doc.complianceScore}%
                      </span>
                    ) : doc.status === 'Analyzing' ? (
                      <span className="font-label-md text-label-md text-on-surface-variant">--</span>
                    ) : (
                      <span className="font-label-md text-label-md text-error bg-error/15 px-1.5 rounded flex items-center justify-center gap-1 max-w-[60px] mx-auto">
                        <AlertCircle size={12} />
                        Err
                      </span>
                    )}
                  </td>
                  <td className="py-md text-right">
                    {doc.status === 'Completed' ? (
                      <button 
                        onClick={() => viewDocIntel(doc)}
                        className="px-sm py-1 rounded bg-surface-container border border-white/10 text-primary font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-all flex items-center gap-xs ml-auto cursor-pointer"
                      >
                        <Eye size={12} />
                        Intelligence
                      </button>
                    ) : (
                      <span className="font-label-sm text-label-sm text-on-surface-variant pr-md">Unavailable</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
