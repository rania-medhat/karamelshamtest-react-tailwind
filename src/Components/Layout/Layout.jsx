import React from 'react'
import style from './Layout.module.css'
import Navbar from '../Navbar/Navbar.jsx'
import Footer from '../Footer/Footer.jsx'
import { Outlet } from 'react-router-dom'

export default function Layout() {

	return <>

		<Navbar />

		<div className="container md:mt-5 lg:py-10  w-full min-h-[500px] overflow-hidden">

			<Outlet></Outlet>
		</div>

		<Footer />

	</>
}
