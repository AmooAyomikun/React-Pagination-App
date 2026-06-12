import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFile } from '@fortawesome/free-solid-svg-icons'

const PostModal = ({post, onClose}) => {
  const userCategoryMap = {
        1: "Technology",
        2: "Technology",
        3: "Design",
        4: "Design",
        5: "Business",
        6: "Business",
        7: "Science",
        8: "Science",
        9: "All",
        10: "All"
    }

    const userAuthorMap = {
        1: "James Doe",
        2: "Ada Okafor",
        3: "Kofi Mensah",
        4: "Zara Nwosu",
        5: "Tunde Musa",
        6: "Ifeoma Bello",
        7: "David Cole",
        8: "Sarah Young",
        9: "John Smith",
        10: "Grace Adams"
    }

    const userDateMap = {
        1: '12 May 2025',
        2: '10 May 2025',
        3: '8 May 2025',
        4: '6 May 2025',
        5: '4 May 2025',
        6: '2 May 2025',
        7: "28 Apr 2025",
        8: "25 Apr 2025",
        9: "22 Apr 2025",
        10: "20 Apr 2025"
    }
    
    const category = userCategoryMap[post.userId]
    const authorName = userAuthorMap[post.userId]
    const date = userDateMap[post.userId]

    const initials = authorName
                     .split(" ")
                     .map((name) => {
                        return name[0]
                     })
                     .join("")

    const wordCount = post.body.split(" ").length
    const readTime = Math.ceil(wordCount / 200)

    React.useEffect(() => {
      function handleEscape(event){
        if(event.key === "Escape"){
          onClose()
        }
      }

      window.addEventListener("keydown", handleEscape)

      return () => {
        window.removeEventListener(
          "keydown", handleEscape
        )
      }
    }, [onClose])

  return (
    <div className='post-modal'>
      <div className="modal-overlay" onClick={onClose} >
        <div className="modal-card" onClick={(e) => {e.stopPropagation()}}>
          <div className="modal-poster">
            <FontAwesomeIcon icon={faFile} />
            <p className='category-badge'>{category}</p>

            <button className="close-btn" onClick={onClose}>X</button>
          </div>
          
          <p className="article-title">{post.title}</p>

          <div className="author-row">
            <div className="avatar">
              {initials}
            </div>

            <div>
              <p>{authorName}</p>
              <p>{date}</p>
            </div>

            <p>{readTime} min read</p>
          </div>

          <p className="article-body">{post.body}</p>

          <div className="tags">
            <span>#{category}</span>
            <span>#Article</span>
            <span>#Blog</span>
          </div>
          
        </div>

      </div>
    </div>
  )
}

export default PostModal