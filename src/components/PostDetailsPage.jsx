import { useParams } from 'react-router-dom';



const dummyPosts = [
  { id: '1', title: 'First Blog Post', content: 'Content of the first post...' },
  { id: '2', title: 'Second Blog Post', content: 'Content of the second post...' },
  { id: '3', title: 'Third Blog Post', content: 'Content of the third post...' },
];


function PostDetailPage() {


  const { postId } = useParams(); // Destructure postId from the object

  // Now you can use postId to fetch data, display content, etc.
  // const post = fetchPostById(postId); // Example: fetch from an API
  return (
    <div>
      <h2>Post ID: {postId}</h2>
      {/* ... display post content based on postId ... */}
    </div>
  );
}

export default PostDetailPage;