import Footer from '@/components/Footer.components'
import Navbar from '@/components/Navbar.components'
import ProjectsList from '@/components/ProjectList.components'
import React from 'react'

const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <Navbar />

      {/* Page Content */}
      <main className="flex-grow pt-24 px-6">
        <ProjectsList/>
      </main>

      {/* Bottom floating bar */}
      <Footer/>
    </div>
  )
}

export default Dashboard