import { useState } from "react"
import { Link,useLocation } from "react-router-dom"
import { FaBars } from "react-icons/fa6";


export default function Header(){
     const[showMenu,setShowMenu]=useState(false);
       const { pathname } = useLocation();


    const menuItems=[
        {
            title:'Home',
            key:'/'
        },
           {
            title:'Projects',
            key:'/projects'
        },
           {
            title:'Contact',
            key:'/contact'
        },
           {
            title:'Courses',
            key:'/courses'
        }
    ]
    return (
        <div className="text-white font-sans fixed inset-0 z-50">
            <div className={`flex bg-theme-color justify-between items-center p-2 shadow-xl/20 ${showMenu ? "flex-col" : ""}` }>
                <div className="flex justify-between w-full items-center">
                    <h1 className="text-4xl font-semibold">Murali Ithanaboina</h1>
                    {/* <button className="block md:hidden" onClick={()=>{
                         setShowMenu(!showMenu)
                    }}>Menu</button> */}
                    <FaBars className="block md:hidden pt-1 cursor-pointer" onClick={()=>{
                         setShowMenu(!showMenu)
                    }}></FaBars>
                </div>
                <div className={`hidden md:flex ` }>
                    {
                        menuItems.map((item)=>{
                            return(
                                <li className={`list-none mx-5 ${item.key==pathname?"bg-white text-black rounded-md p-1":""}`}>
                                    <Link to={`${item.key}`}>{item.title}</Link>
                                </li>
                            )
                        })
                    }
                </div>
                  {showMenu && (<div className={`block md:hidden flex flex-col w-full mt-1 ${showMenu?"content-start":""}`} >
                    {
                        menuItems.map((item)=>{
                            return(
                                <li className={`list-none my-2 ${item.key==pathname?"bg-white text-black rounded-md p-1":""}`}>
                                    <Link to={`${item.key}`}>{item.title}</Link>
                                </li>
                            )
                        })
                    }
                </div>)
}
 
            </div>

        </div>

    )
}