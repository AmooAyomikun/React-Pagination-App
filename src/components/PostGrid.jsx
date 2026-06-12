import React from 'react'
import PostCard from './PostCard'

const PostGrid = ({posts, onSelect, loading}) => {
  return (
    <div className='post-grid'>
        {posts.length === 0 && !loading 
            ? "No articles found. Try a different search term or clear the filters." 
            : (posts.map((post) => {
                    return <div className="postcard" key={post.id}>
                        <PostCard post={post} onSelect={onSelect} />
                    </div>
                })
            )    
        }
    </div>
  )
}

export default PostGrid