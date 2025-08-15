import React from 'react'
import "./Home.css"
import SideBar from '../../Components/SideBar/SideBar'
import Feed  from '../../Components/Feed/Feed'
export const Home = ({sideBar}) => {
  return (
    <>
    <SideBar sideBar={sideBar}/>
    <div className={`container ${sideBar?"":"large-container"}`}>
        <Feed/>
    </div>
    </>
  )
}
