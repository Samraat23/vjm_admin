import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { ReactQuillModules } from './ReactQuillModules';
import 'react-quill/dist/quill.snow.css';

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

// import Quill from 'quill';
// import ImageResize from 'quill-image-resize-module-react';

// Register ImageResize module with Quill
// Quill.register('modules/imageResize', ImageResize);

let Quill: any;
let ImageResize: any;

// if (typeof window !== 'undefined') {
//   Quill = require('quill');
//   ImageResize = require('quill-resize-image').default;
//   Quill.register('modules/imageResize', ImageResize);
// }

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
  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('quill').then((Quill) => {
        import('quill-resize-image').then((ImageResize) => {
          Quill.default.register('modules/imageResize', ImageResize.default);
        });
      });
    }
  }, []);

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
