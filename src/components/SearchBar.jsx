import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSearch } from '@fortawesome/free-solid-svg-icons'

const SearchBar = ({query, onQueryChange, onSearch}) => {
    function handleKeydown(event){
        if(event.key === "Enter"){
            onSearch()
        }
    }
  return (
    <div className='searchbar'>
        <FontAwesomeIcon icon={faSearch} className='icon' />
        <input 
                type="text" 
                value={query} 
                onKeyDown={handleKeydown}
                onChange={(e) => onQueryChange(e.target.value)} 
                placeholder='Search articles...'
        />
        <button onClick={onSearch}>Search</button>
    </div>
  )
}

export default SearchBar