import { useState } from 'react'
import Cursor from './components/Cursor.jsx'
import Navbar from './components/Navbar.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import CaseStudy from './pages/CaseStudy.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Skills from './pages/Skills.jsx'

export default function App() {
  const [page, setPage] = useState('home')
  const [blogSlug, setBlogSlug] = useState('')
  const [projectSlug, setProjectSlug] = useState('nova')

  const handleSetPage = (nextPage, slug) => {
    setPage(nextPage)
    if (nextPage !== 'blogDetail') setBlogSlug('')
    if (nextPage === 'caseStudy' && slug) setProjectSlug(slug)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const openBlogPost = (slug) => {
    setBlogSlug(slug)
    setPage('blogDetail')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const pages = {
    home: <Home setPage={handleSetPage}/>,
    projects: <Projects setPage={handleSetPage}/>,
    caseStudy: <CaseStudy slug={projectSlug} setPage={handleSetPage}/>,
    skills: <Skills/>,
    blog: <Blog openPost={openBlogPost}/>,
    blogDetail: <BlogPost slug={blogSlug} setPage={handleSetPage} openPost={openBlogPost}/>,
    contact: <Contact/>,
  }

  return (
    <>
      <Navbar page={page} setPage={handleSetPage}/>
      <main key={page}>{pages[page]}</main>
    </>
  )
}
