import React from 'react'

const FilterBar = ({category, onCategoryChange, totalResults, startResult, endResult}) => {
    const categoryOptions = ["All", "Technology", "Design", "Business", "Science"]
  return (
    <div className='filterbar'>
        <div className="filter-row">
            <div className="left-filter">
                {categoryOptions.map((option) => {
                    return <button 
                                className={option === category ? 'category active' : "category" } 
                                key={option}
                                onClick={() => onCategoryChange(option)}
                                >
                                    {option}
                            </button>
                })}
            </div>
            
            <div className="right-filter">
                <p>Showing {startResult} - {endResult} of {totalResults} results</p>
            </div>
        </div>
    </div>
  )
}

export default FilterBar