import React from 'react';
import dynamic from 'next/dynamic';
import { ReactQuillModules } from './ReactQuillModules';
import 'react-quill/dist/quill.snow.css';
// import Quill from 'quill';
// import ImageResize from 'quill-image-resize-module-react';

// Register ImageResize module with Quill
// Quill.register('modules/imageResize', ImageResize);

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

interface CustomTextEditorProps {
  name?: string;
  label?: string;
  placeholder?: string;
  value?: string;
  required?: boolean;
  className?: string;
  onChange?: (value: string) => void;
}

const CustomTextEditor: React.FC<CustomTextEditorProps> = ({
  name,
  label,
  placeholder = 'Write Something Here...',
  value = '',
  required = false,
  className = '',
  onChange
}) => {
  return (
    <div className="space-y-2">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-700"
        >
          {label}
          {required && <span className="text-red-600"> *</span>}
        </label>
      )}
      <ReactQuill
        id={name}
        theme="snow"
        modules={ReactQuillModules}
        placeholder={placeholder}
        value={value}
        onChange={(editorValue: any) => {
          if (onChange) onChange(editorValue);
        }}
        className={`quill-editor ${className}`}
      />
    </div>
  );
};

export default CustomTextEditor;
