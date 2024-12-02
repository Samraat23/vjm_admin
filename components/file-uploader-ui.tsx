'use client'

import { Fragment, useState } from 'react'

// Shadcn UI imports
import { Box, Button, Typography, IconButton, List, ListItem } from '@shadcn-ui/react'

// ** Icon Imports
import { File, UploadCloud, XCircleIcon } from 'lucide-react'

// ** Third Party Components
import { useDropzone } from 'react-dropzone'
import { toast } from 'sonner'

const fileSizeFormat = (fileSize: number) => {
    return Math.round(fileSize / 100) / 10 > 1000
        ? `${(Math.round(fileSize / 100) / 10000).toFixed(1)} mb`
        : `${(Math.round(fileSize / 100) / 10).toFixed(1)} kb`
};

const fileObjToString = (accepted: any): string => {
    if (!accepted) {
        accepted = {
            'image/*': ['.png', '.jpg', '.jpeg', '.gif']
        };
    }
    let extArr: string[] = [];
    const keys = Object.keys(accepted);
    if (keys?.length) {
        for (const key of keys) {
            const valueArr = accepted[key];
            for (const ext of valueArr) {
                extArr.push("*"+ext);
            }
        }
    }
    return extArr.join(', ');
}

const FileUploaderNew = ({ title, accepted, maxSize, maxFiles, name, onChange }: any) => {
    // ** State
    const [files, setFiles] = useState<any>([]);

    // ** Hooks
    const { getRootProps, getInputProps } = useDropzone({
        ...(maxFiles && { maxFiles: maxFiles }), // 2
        ...(maxSize && { maxSize: maxSize }), // 2000000
        accept: accepted ? accepted : {
            'image/*': ['.png', '.jpg', '.jpeg', '.gif']
        },
        onDrop: acceptedFiles => {
            setFiles(acceptedFiles.map(file => Object.assign(file)));
            if (onChange) onChange({
                target: {
                    name: name,
                    value: acceptedFiles.map(file => Object.assign(file)),
                }
            });
        },
        onDropRejected: () => {
            toast.error(`You can only upload ${maxFiles ? maxFiles : ''} files & maximum size of 2 MB.`, {
                duration: 2000
            })
        }
    });

    const renderFilePreview = (file: any) => {
        if (file.type.startsWith('image')) {
            return <img width={38} height={38} alt={file.name} src={URL.createObjectURL(file)} />
        } else {
            return <File size={24} />
        }
    }

    const handleRemoveFile = (file: any) => {
        const uploadedFiles = files;
        const filtered = uploadedFiles.filter((i: any) => i.name !== file.name);
        setFiles([...filtered]);
        if (onChange) onChange({
            target: {
                name: name,
                value: [...filtered],
            }
        });
    }

    const fileList = files.map((file: any) => (
        <ListItem key={file.name}>
            <div className='file-details'>
                <div className='file-preview'>{renderFilePreview(file)}</div>
                <div>
                    <Typography className='file-name'>{file.name}</Typography>
                    <Typography className='file-size' variant='body2'>
                        {fileSizeFormat(file.size)}
                    </Typography>
                </div>
            </div>
            <IconButton onClick={() => handleRemoveFile(file)}>
                <XCircleIcon size={20} />
            </IconButton>
        </ListItem>
    ));

    const handleRemoveAllFiles = () => {
        setFiles([]);
        if (onChange) onChange({
            target: {
                name: name,
                value: [],
            }
        });
    }

    return (
        <Box className="dropzone-container">
            <div {...getRootProps({ className: 'dropzone' })}>
                <input {...getInputProps()} />
                <Box sx={{ textAlign: 'center', flexDirection: 'column' }}>
                    <Typography variant='h3' sx={{ mb: 1 }}>
                        {title ?? ''}
                    </Typography>
                    <Box
                        sx={{
                            mb: 8.75,
                            width: 48,
                            height: 48,
                            display: 'flex',
                            borderRadius: 1,
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: 'rgba(0, 0, 0, 0.08)' // Replace hexToRGBA with your custom styles
                        }}
                    >
                        <UploadCloud size={28} />
                    </Box>
                    <Typography variant='h4' sx={{ mb: 2.5 }}>
                        Drop files here or click to upload.
                    </Typography>
                    <Typography sx={{ color: 'text.secondary' }}>Allowed {fileObjToString(accepted)}</Typography>
                    <Typography sx={{ color: 'text.secondary' }}>
                        {`${maxFiles ? `max ${maxFiles} files` : ''} ${(maxFiles && maxSize) ? 'and ' : ''}${maxSize ? `max size of ${fileSizeFormat(maxSize)}` : ''}`}
                    </Typography>
                </Box>
            </div>
            {files.length ? (
                <Fragment>
                    <List>{fileList}</List>
                    <div className='buttons'>
                        <Button color='error' variant='outlined' onClick={handleRemoveAllFiles}>
                            Remove All
                        </Button>
                    </div>
                </Fragment>
            ) : null}
        </Box>
    );
}

export default FileUploaderNew;
