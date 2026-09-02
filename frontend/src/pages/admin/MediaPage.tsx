import { useEffect, useState } from "react";

import {
    createMedia,
    deleteMedia,
    getMedia,
    updateMedia,
    type Media,
    type CreateMediaData
} from "../../api/media.api";

function MediaPage() {

    const [medias, setMedias] = useState<Media[]>([]);

    const [loading, setLoading] = useState(false);

    const [showModal, setShowModal] = useState(false);

    const [editingMedia, setEditingMedia] =
        useState<Media | null>(null);

    const [formData, setFormData] =
        useState<CreateMediaData>({
            fileName: "",
            fileUrl: "",
            mimeType: "",
            fileSize: 0
        });

    const fetchData = async () => {

        try {

            setLoading(true);

            const response = await getMedia();

            setMedias(response.data);

        } catch (error) {

            console.error(
                "Failed to fetch data:",
                error
            );

            alert("Failed to load media");

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchData();

    }, []);

    const handleOpenCreate = () => {

        setEditingMedia(null);

        setFormData({
            fileName: "",
            fileUrl: "",
            mimeType: "",
            fileSize: 0
        });

        setShowModal(true);

    };

    const handleOpenEdit = (
        media: Media
    ) => {

        setEditingMedia(media);

        setFormData({
            fileName: media.fileName,
            fileUrl: media.fileUrl,
            mimeType: media.mimeType,
            fileSize: media.fileSize
        });

        setShowModal(true);

    };

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement
        >
    ) => {

        const {
            name,
            value
        } = e.target;

        let newValue: string | number =
            value;

        if (name === "fileSize") {

            newValue = Number(value);

        }

        setFormData({
            ...formData,
            [name]: newValue
        });

    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        try {

            if (editingMedia) {

                await updateMedia(
                    editingMedia.id,
                    formData
                );

                alert(
                    "Update Media successfully"
                );

            } else {

                await createMedia(
                    formData
                );

                alert(
                    "Create Media successfully"
                );

            }

            setShowModal(false);

            fetchData();

        } catch (error: any) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }

    };

    const handleDelete = async (
        id: string
    ) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this Media?"
        );

        if (!confirmed) {

            return;

        }

        try {

            await deleteMedia(id);

            alert(
                "Delete Media successfully"
            );

            fetchData();

        } catch (error: any) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to delete Media"
            );

        }

    };

    return (

        <div>

            <div
                className="d-flex justify-content-between align-items-center mb-4"
            >

                <div>

                    <h3 className="h2 mb-1">
                        Media Management
                    </h3>

                    <p className="text-muted mb-0">
                        Manage media files
                    </p>

                </div>

                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                >

                    <i className="bi bi-plus-lg me-2"></i>

                    Add Media

                </button>

            </div>

            <div className="card">

                <div className="card-body">

                    {loading ? (

                        <div className="text-center p-5">

                            <div
                                className="spinner-border text-primary"
                                role="status"
                            >

                                <span className="visually-hidden">
                                    Loading...
                                </span>

                            </div>

                        </div>

                    ) : (

                        <div className="table-responsive">

                            <table
                                className="table table-hover align-middle mb-0"
                            >

                                <thead>

                                    <tr>

                                        <th>File Name</th>

                                        <th>Preview</th>

                                        <th>Mime Type</th>

                                        <th>File Size</th>

                                        <th
                                            className="text-end"
                                        >
                                            Actions
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {medias.length === 0 ? (

                                        <tr>

                                            <td
                                                colSpan={5}
                                                className="text-center text-muted py-4"
                                            >

                                                No media found

                                            </td>

                                        </tr>

                                    ) : (

                                        medias.map(
                                            (media) => (

                                                <tr
                                                    key={media.id}
                                                >

                                                    <td>
                                                        {media.fileName}
                                                    </td>

                                                    <td>

                                                        {media.mimeType.startsWith(
                                                            "image/"
                                                        ) ? (

                                                            <img
                                                                src={media.fileUrl}
                                                                alt={media.fileName}
                                                                style={{
                                                                    width: "80px",
                                                                    height: "50px",
                                                                    objectFit: "cover"
                                                                }}
                                                            />

                                                        ) : (

                                                            <a
                                                                href={media.fileUrl}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                            >
                                                                View File
                                                            </a>

                                                        )}

                                                    </td>

                                                    <td>
                                                        {media.mimeType}
                                                    </td>

                                                    <td>
                                                        {media.fileSize}
                                                    </td>

                                                    <td
                                                        className="text-end"
                                                    >

                                                        <button
                                                            className="btn btn-sm btn-outline-primary me-2"
                                                            onClick={() =>
                                                                handleOpenEdit(
                                                                    media
                                                                )
                                                            }
                                                        >

                                                            <i className="bi bi-pencil"></i>

                                                        </button>

                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    media.id
                                                                )
                                                            }
                                                        >

                                                            <i className="bi bi-trash"></i>

                                                        </button>

                                                    </td>

                                                </tr>

                                            )
                                        )

                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

            {showModal && (

                <div
                    className="modal d-block"
                    tabIndex={-1}
                    style={{
                        backgroundColor:
                            "rgba(0,0,0,0.5)"
                    }}
                >

                    <div className="modal-dialog">

                        <div className="modal-content">

                            <form
                                onSubmit={handleSubmit}
                            >

                                <div className="modal-header">

                                    <h5 className="modal-title">

                                        {editingMedia
                                            ? "Edit Media"
                                            : "Add Media"
                                        }

                                    </h5>

                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() =>
                                            setShowModal(false)
                                        }
                                    ></button>

                                </div>

                                <div className="modal-body">

                                    <div className="mb-3">

                                        <label
                                            className="form-label"
                                        >
                                            File Name
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="fileName"
                                            value={
                                                formData.fileName
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            required
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label
                                            className="form-label"
                                        >
                                            File URL
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="fileUrl"
                                            value={
                                                formData.fileUrl
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            required
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label
                                            className="form-label"
                                        >
                                            Mime Type
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="mimeType"
                                            value={
                                                formData.mimeType
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            required
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label
                                            className="form-label"
                                        >
                                            File Size
                                        </label>

                                        <input
                                            type="number"
                                            className="form-control"
                                            name="fileSize"
                                            value={
                                                formData.fileSize
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            min="0"
                                            required
                                        />

                                    </div>

                                </div>

                                <div className="modal-footer">

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            setShowModal(false)
                                        }
                                    >

                                        Cancel

                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >

                                        {editingMedia
                                            ? "Update Media"
                                            : "Create Media"
                                        }

                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

}

export default MediaPage;