import React, { useState, useEffect } from 'react'
import Photo from './Photo'

const clientID = `?client_id=${import.meta.env.VITE_API_KEY}`
const mainUrl = `https://api.unsplash.com/photos/`
const searchUrl = `https://api.unsplash.com/search/photos/`

function App() {
  const [image, setImage] = useState([])
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  const fetchImages = async () => {
    let url
    if(search) {
      url = `${searchUrl}${clientID}&query=${search}&page=${page}`
    } else {
      url = `${mainUrl}${clientID}&page=${page}`
    }
    const response = await fetch(url)
    const data = await response.json()
    const newImages = search ? data.results : data

    setImage((old) => {
      if(page === 1) return newImages  // fresh search = replace
      return [...old, ...newImages]    // load more = add to existing
    })
  }

  // runs when search changes → reset everything
  useEffect(() => {
    setPage(1)
    setImage([])
  }, [search])

  // runs when page changes → fetch images
  useEffect(() => {
    fetchImages()
  }, [page, search])

  return (
    <>
      <h2>stock photos starter</h2>
      <div className="search-form">
        <input
          type="text"
          placeholder='search.....'
          className='form-input'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className='submit-btn'>search photo</button>
      </div>

      <div className="photos-container">
        {image.map((item) => (
          <Photo key={item.id} url={item.urls.regular} />
        ))}
      </div>

      <div className="btn-load">
        <button className='btn' onClick={() => setPage(page + 1)}>
          load more
        </button>
      </div>
    </>
  )
}

export default App
 