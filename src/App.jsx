import React from 'react'
import LoadingState from './components/LoadingState'
import ErrorState from './components/ErrorState'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFolder } from '@fortawesome/free-solid-svg-icons'
import SearchBar from './components/SearchBar'
import FilterBar from './components/FilterBar'
import PostGrid from './components/PostGrid'
import Pagination from './components/Pagination'
import PostModal from './components/PostModal'


const App = () => {
  const[query, setQuery] = React.useState("")
  const[category, setCategory] = React.useState("All")
  const[posts, setPosts] = React.useState([])
  const[currentPage, setCurrentPage] = React.useState(1)
  const[totalResults, setTotalResults] = React.useState(0)
  const[perPage, setPerPage] = React.useState(6)
  const[selectedPost, setSelectedPost] = React.useState(null)
  const[loading, setLoading] = React.useState(false)
  const[error, setError] = React.useState(null)

  async function fetchPosts(pageNumber, limit, searchQuery) {
    setLoading(true)
    setError(null)

    try {
      const url = `https://jsonplaceholder.typicode.com/posts?_page=${pageNumber}&_limit=${limit}`
      const response = await fetch(url)

      if(!response.ok){
        throw new Error("Something went wrong");
      }

      const totalCount = response.headers.get("x-total-count")
      setTotalResults(Number(totalCount))

      const data = await response.json()
      setPosts(data)
    } catch (error) {
      setError(error.message)
    }finally{
      setLoading(false)
    }
  }

  React.useEffect(() => {
    fetchPosts(currentPage, perPage, query)
  },[currentPage, perPage, query])

  function handleQueryChange(value){
    setQuery(value)
  }

  function handleSearch(){
    setCurrentPage(1)
  }

  function handleCategoryChange(value){
    setCategory(value)
    setCurrentPage(1)
  }

  function handlePageChange(number){
    setCurrentPage(number)
  }

  function handlePerPageChange(number){
    setPerPage(number)
    setCurrentPage(1)
  }

  function handleSelectPost(object){
    setSelectedPost(object)
  }

  function handleCloseModal(){
    setSelectedPost(null)
  }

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

  const filteredPosts = posts.filter((post) => {
    const postCategory = userCategoryMap[post.userId]
    if(category === "All") return true

    return postCategory === category
  }).filter((post) => {
    return post.title.toLowerCase().includes(query.toLowerCase())
  })

  const totalPages = Math.ceil(totalResults / perPage)
  const startResult = (currentPage - 1) * perPage + 1
  const endResult = Math.min(currentPage * perPage, totalResults)
  
  return (
    <div className='app'>
      <div className="header">
        <div className="left-header">
          <FontAwesomeIcon icon={faFolder} />
          <h1>ReadIt</h1>
        </div>

        <div className="right-header">
          <p>Browsing {totalResults} articles</p>
        </div>
      </div>
      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}

      <SearchBar query={query} onQueryChange={handleQueryChange} onSearch={handleSearch} />
      <FilterBar category={category} onCategoryChange={handleCategoryChange} startResult={startResult} endResult={endResult} totalResults={totalResults} />
      
      {loading === false && error === null && <PostGrid posts={filteredPosts} onSelect={handleSelectPost}/> }
      {filteredPosts.length > 0 && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} onPerPageChange={handlePerPageChange} perPage={perPage} />}

      {selectedPost !== null && <PostModal post={selectedPost} onClose={handleCloseModal} />}
    </div>
  )
}

export default App