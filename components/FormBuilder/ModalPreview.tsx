import React from 'react';

interface ModalPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  formData: Record<string, any>;
}

const ModalPreview: React.FC<ModalPreviewProps> = ({ isOpen, onClose, formData }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg p-6 shadow-lg">
        <h2 className="text-xl font-bold mb-4">Form Data Preview</h2>
        <pre className="whitespace-pre-wrap">{JSON.stringify(formData, null, 2)}</pre>
        <button
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          onClick={onClose}
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default ModalPreview;