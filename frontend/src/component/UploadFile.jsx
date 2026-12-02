
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./UploadFile.css";

const API_URL = "http://localhost:4000/user";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100 MB

const ALLOWED_VIDEO_TYPES = [
    "video/mp4",
    "video/webm",
    "video/quicktime"
];

function UploadFile({ onClose, onPostSuccess }) {
    const [file, setFile] = useState(null);
    const [text, setText] = useState("");
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);

    const fileInputRef = useRef(null);

    const token = localStorage.getItem("token");

    const isVideo = file?.type.startsWith("video/");

    // Close modal with Escape key.
    useEffect(() => {
        function handleEscape(e) {
            if (e.key === "Escape" && !loading) {
                onClose();
            }
        }

        const previousOverflow = document.body.style.overflow;

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = previousOverflow;
        };
    }, [onClose, loading]);

    // Clean up preview URLs when they are replaced or removed.
    useEffect(() => {
        if (!preview) return;

        return () => {
            URL.revokeObjectURL(preview);
        };
    }, [preview]);

    function handleFileChange(e) {
        const selectedFile = e.target.files[0];

        if (!selectedFile) return;

        setMessage("");
        setError(false);

        const isImage = selectedFile.type.startsWith("image/");
        const isSupportedVideo = ALLOWED_VIDEO_TYPES.includes(
            selectedFile.type
        );

        if (!isImage && !isSupportedVideo) {
            setMessage(
                "Please select an image or a supported video (MP4, WebM, MOV)."
            );
            setError(true);
            e.target.value = "";
            return;
        }

        if (isImage && selectedFile.size > MAX_IMAGE_SIZE) {
            setMessage("Images must be smaller than 10 MB.");
            setError(true);
            e.target.value = "";
            return;
        }

        if (isSupportedVideo && selectedFile.size > MAX_VIDEO_SIZE) {
            setMessage("Videos must be smaller than 100 MB.");
            setError(true);
            e.target.value = "";
            return;
        }

        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
    }

    function removeFile() {
        setFile(null);
        setPreview("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setMessage("");
        setError(false);

        if (!text.trim() && !file) {
            setMessage("Please write something or select media.");
            setError(true);
            return;
        }

        if (!token) {
            setMessage("Please log in before creating a post.");
            setError(true);
            return;
        }

        const formData = new FormData();

        if (file) {
            formData.append("file", file);
        }

        formData.append("text", text);

        try {
            setLoading(true);

            const response = await axios.post(
                `${API_URL}/upload`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(
                response.data.message || "Post uploaded successfully!"
            );

            setError(false);

            setFile(null);
            setText("");
            setPreview("");

            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }

            if (onPostSuccess) {
                await onPostSuccess();
            }

            // Close after successful upload.
            setTimeout(() => {
                onClose();
            }, 700);

        } catch (err) {
            console.error("Upload error:", err);

            setMessage(
                err.response?.data?.message ||
                "Failed to upload your post. Please try again."
            );

            setError(true);

        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            className="upload-modal-overlay"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !loading) {
                    onClose();
                }
            }}
        >
            <div
                className="upload-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="upload-modal-title"
            >
                <header className="upload-header">
                    <button
                        type="button"
                        className="upload-back-button"
                        onClick={onClose}
                        disabled={loading}
                        aria-label="Close modal"
                    >
                        ×
                    </button>

                    <div>
                        <h1 id="upload-modal-title">Create post</h1>
                        <p>Share something with your community.</p>
                    </div>
                </header>

                <form onSubmit={handleSubmit} className="upload-form">
                    <div className="upload-user-avatar">U</div>

                    <div className="upload-form-content">
                        <label
                            htmlFor="post-text"
                            className="upload-label"
                        >
                            What is happening?
                        </label>

                        <textarea
                            id="post-text"
                            className="upload-textarea"
                            placeholder="Write your thoughts..."
                            value={text}
                            onChange={(e) => {
                                setText(e.target.value);
                                setMessage("");
                            }}
                            rows={5}
                            maxLength={1000}
                        />

                        <div className="upload-character-count">
                            {text.length}/1000
                        </div>

                        {/* Image or video preview */}
                        {preview && file && (
                            <div className="upload-preview">
                                {isVideo ? (
                                    <video
                                        src={preview}
                                        controls
                                        playsInline
                                        className="upload-preview-video"
                                    >
                                        Your browser does not support video.
                                    </video>
                                ) : (
                                    <img
                                        src={preview}
                                        alt="Selected image preview"
                                    />
                                )}

                                <button
                                    type="button"
                                    className="upload-remove-preview"
                                    onClick={removeFile}
                                    aria-label="Remove selected media"
                                    disabled={loading}
                                >
                                    ×
                                </button>
                            </div>
                        )}

                        {file && (
                            <div className="upload-file-info">
                                <span>{isVideo ? "🎬" : "🖼️"}</span>

                                <span className="upload-file-name">
                                    {file.name}
                                </span>

                                <button
                                    type="button"
                                    onClick={removeFile}
                                    className="upload-clear-file"
                                    disabled={loading}
                                >
                                    Remove
                                </button>
                            </div>
                        )}

                        <div className="upload-actions">
                            <label
                                htmlFor="post-file"
                                className="upload-file-button"
                            >
                                <span>＋</span>
                                <span>Add media</span>
                            </label>

                            <input
                                ref={fileInputRef}
                                id="post-file"
                                className="upload-file-input"
                                type="file"
                                accept="image/*,video/mp4,video/webm,video/quicktime"
                                onChange={handleFileChange}
                                disabled={loading}
                            />

                            <button
                                type="submit"
                                className="upload-submit-button"
                                disabled={
                                    loading ||
                                    (!text.trim() && !file)
                                }
                            >
                                {loading ? "Posting..." : "Post"}
                            </button>
                        </div>

                        <p className="upload-media-hint">
                            Images up to 10 MB · Videos up to 100 MB
                        </p>

                        {message && (
                            <p
                                className={`upload-message ${
                                    error
                                        ? "upload-message-error"
                                        : "upload-message-success"
                                }`}
                                role="status"
                            >
                                {message}
                            </p>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}

export default UploadFile;
