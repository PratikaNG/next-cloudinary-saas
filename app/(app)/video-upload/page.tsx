"use client"
import React,{useState} from 'react'
import axios from "axios"
import { useRouter } from 'next/navigation'
import { error } from 'console'

export default function VideoUpload() {
  const [file,setFile] = useState<File | null>(null)
  const [title,setTitle] = useState("")
  const [description,setDescription] = useState("")
  const [isUploading,setIsUploading] = useState(false)
  const [success,setSuccess] = useState(false)
  const [error,setError] = useState(null)
  const router = useRouter()
  // max file size should be 70mb

  const MAX_FILE_SIZE = 70 * 1024 * 1024;

  const handleSubmit = async(e:React.FormEvent)=>{
      e.preventDefault();
      if(!file) return;
      if(file.size > MAX_FILE_SIZE){
        return (
          <div className="alert alert-error">
            <span>File size too large.</span>
          </div>
        )
      }
      setIsUploading(true);
      const formData = new FormData();
      formData.append("file",file)
      formData.append("title",title)
      formData.append("description",description)
      formData.append("originalSize",file.size.toString())

      try {
        const response = await axios.post('/api/video-upload',formData)
        // check for 200 response
        if(response.status == 200){
          console.log("success video upload",response)
          setSuccess(true)

        }
      } catch (error:any) {
        
        console.log("Video-upload error.")
        setError(error.message)
      }finally{
        setIsUploading(false)
      }
  }

  return (
    <div className="container mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Upload Video</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">
                <span className="label-text">Title</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input input-bordered w-full"
                required
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Description</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="textarea textarea-bordered w-full"
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Video File</span>
              </label>
              <input
                type="file"
                accept="video/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="file-input file-input-bordered w-full"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isUploading}
            >
              {isUploading ? "Uploading..." : "Upload Video"}
            </button>
          </form>
              {success ?<div className="toast toast-top toast-center">
      <div className="alert alert-info">
        <span>Video uploaded successfully</span>
      </div></div> : <div className="toast toast-top toast-center">
      <div className="alert alert-erroe">
        <span>{error}</span>
      </div></div>}
        </div>
  )
}
