import { useNavigate, useParams } from "react-router-dom";
import { JAVA_BACKEND_URL } from "../utils/config";
import "./css/BlogDetail.css";
import { useEffect, useState } from "react";

const API_URL = `${JAVA_BACKEND_URL}`

export default function BlogDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post,setPost] = useState(null);
    const [relatedPosts, setRelatedPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(true);
    const [bookmarked, setBookmarked] = useState(false);

    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser") || localStorage.getItem("user") || "{}");
    const isAdmin = loggedUser?.role === "ADMIN" || localStorage.getItem("role") === "ADMIN";

    //Modal State
    const [showEditModal, setShowEditModal] = useState(false);
    const [submitting, setSubmitting] = useState(fasle);
    const [editFormData, setEditFormData] = useState({
        title: "",
        category: "",
        author: "",
        excerpt: "",
        content: "",
        imageUrl: "",
        readTime: 5,
    });

    useEffect(() => {
        window.scrollTo(0,0);
        fetchBlogPost();
    },[id]);

    
}