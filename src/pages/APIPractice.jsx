import { useEffect, useState } from "react";

function ApiPractice({ posts, setPosts, nextId, setNextId }) {


  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    document.title = "API Functionality";
  }, []);


  const handleSubmit = () => {

    if (!title || !body) return alert("Fill all fields");

    if (editId) {
      setPosts(posts.map(post =>
        post.id === editId ? { ...post, title, body } : post
      ));
      alert("Updated successfully!");
      resetForm();
    } else {
      const newPost = { id: nextId, title, body };
      setPosts([newPost, ...posts]);
      setNextId(nextId + 1);
      alert("Submitted successfully!");
      resetForm();
    }
  };

  const editPost = (post) => {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
  };

  const deletePost = (id) => {
    setDeletingId(id);
    setPosts(posts.filter(post => post.id !== id));
    alert("Deleted successfully!");
    setDeletingId(null);
  };

  const resetForm = () => {
    setTitle("");
    setBody("");
    setEditId(null);
  };

  const clearPosts = () => {
    setPosts([]);
  };

  return (
    <div>
      <h2>API Practice</h2>

      <h3>{editId ? "Edit Post" : "Add New Post"}</h3>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <br /><br />

      <button onClick={handleSubmit} disabled={submitting || updating}>
        {editId
          ? (updating ? "Updating..." : "Update")
          : (submitting ? "Submitting..." : "Submit")}
      </button>

      {editId && (
        <button onClick={resetForm}>Cancel Edit</button>
      )}

      <button onClick={clearPosts} style={{ marginLeft: '10px' }}>
        Clear Table
      </button>

      <hr />

      <table cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>

                <button onClick={() => editPost(post)}>
                  Edit
                </button>

                <button
                  onClick={() => deletePost(post.id)}
                  disabled={deletingId === post.id}
                >
                  {deletingId === post.id ? "Deleting..." : "Delete"}
                </button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ApiPractice;