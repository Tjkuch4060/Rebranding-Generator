'use client'

import { useState, useCallback } from 'react'
import { Card, CardContent } from "./card"
import { Button } from "./button"
import { Badge } from "./badge"
import { Progress } from "./progress"
import { Alert, AlertDescription } from "./alert"
import { 
  Upload, FileText, X, AlertCircle, CheckCircle, File
} from 'lucide-react'
import { useDropzone } from 'react-dropzone'

interface FileUploadProps {
  onFileSelect: (file: File | null) => void
  acceptedTypes?: string[]
  maxSize?: number // in MB
  currentFile?: File | null
  disabled?: boolean
}

interface UploadedFile {
  file: File
  progress: number
  status: 'uploading' | 'success' | 'error'
  error?: string
}

export function FileUpload({ 
  onFileSelect, 
  acceptedTypes = ['.pdf', '.doc', '.docx', '.txt', '.rtf'], 
  maxSize = 10,
  currentFile,
  disabled = false 
}: FileUploadProps) {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null)
  const [dragActive, setDragActive] = useState(false)

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return
    
    const file = acceptedFiles[0]
    
    // Validate file size
    if (file.size > maxSize * 1024 * 1024) {
      setUploadedFile({
        file,
        progress: 0,
        status: 'error',
        error: `File size exceeds ${maxSize}MB limit`
      })
      return
    }

    // Start upload simulation
    setUploadedFile({
      file,
      progress: 0,
      status: 'uploading'
    })

    // Simulate upload progress
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise(resolve => setTimeout(resolve, 100))
      setUploadedFile(prev => prev ? { ...prev, progress } : null)
    }

    // Complete upload
    setUploadedFile(prev => prev ? { 
      ...prev, 
      progress: 100, 
      status: 'success' 
    } : null)
    
    onFileSelect(file)
  }, [maxSize, onFileSelect])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/plain': ['.txt'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/rtf': ['.rtf']
    },
    maxFiles: 1,
    disabled
  })

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase()
    switch (ext) {
      case 'pdf': return <FileText className="h-8 w-8 text-red-600" />
      case 'doc':
      case 'docx': return <FileText className="h-8 w-8 text-blue-600" />
      case 'txt':
      case 'rtf': return <File className="h-8 w-8 text-gray-600" />
      default: return <FileText className="h-8 w-8 text-gray-600" />
    }
  }

  const formatFileSize = (bytes: number) => {
    if (!bytes) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
  }

  const removeFile = () => {
    setUploadedFile(null)
    onFileSelect(null)
  }

  // Show current file if exists
  const displayFile = uploadedFile || (currentFile ? {
    file: currentFile,
    progress: 100,
    status: 'success' as const
  } : null)

  return (
    <div className="space-y-4">
      {!displayFile && (
        <Card 
          {...getRootProps()} 
          className={`border-2 border-dashed transition-all duration-200 cursor-pointer ${
            isDragActive || dragActive
              ? 'border-blue-400 bg-blue-50' 
              : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <CardContent className="p-8 text-center">
            <input {...getInputProps()} />
            
            <div className="flex flex-col items-center space-y-4">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                isDragActive ? 'bg-blue-100' : 'bg-gray-100'
              }`}>
                <Upload className={`h-8 w-8 ${
                  isDragActive ? 'text-blue-600' : 'text-gray-400'
                }`} />
              </div>
              
              <div>
                <p className="text-lg font-medium text-gray-900 mb-2">
                  {isDragActive ? 'Drop your PLR file here' : 'Upload PLR Content'}
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  Drag and drop your file here, or click to browse
                </p>
                
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {acceptedTypes.map((type) => (
                    <Badge key={type} variant="secondary" className="text-xs">
                      {type.toUpperCase()}
                    </Badge>
                  ))}
                </div>
                
                <p className="text-xs text-gray-500">
                  Maximum file size: {maxSize}MB
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {displayFile && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                {getFileIcon(displayFile.file.name)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {displayFile.file.name}
                  </p>
                  <Button
                    variant="ghost" 
                    size="sm"
                    onClick={removeFile}
                    disabled={disabled}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                  <span>{formatFileSize(displayFile.file.size)}</span>
                  <div className="flex items-center space-x-1">
                    {displayFile.status === 'success' && (
                      <>
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-green-600">Uploaded</span>
                      </>
                    )}
                    {displayFile.status === 'error' && (
                      <>
                        <AlertCircle className="h-4 w-4 text-red-600" />
                        <span className="text-red-600">Error</span>
                      </>
                    )}
                  </div>
                </div>

                {displayFile.status === 'uploading' && (
                  <Progress value={displayFile.progress} className="h-2" />
                )}

                {displayFile.status === 'error' && displayFile.error && (
                  <Alert className="mt-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription className="text-sm">
                      {displayFile.error}
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {displayFile && !disabled && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setUploadedFile(null)}
          className="w-full"
        >
          <Upload className="h-4 w-4 mr-2" />
          Upload Different File
        </Button>
      )}
    </div>
  )
}
