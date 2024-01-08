/**
 * Modified from: https://www.tailbits.com/components/free?id=616d10b399d49f4ae8c35e99
 */

import { NavLink } from "@remix-run/react";
import classNames from "classnames";
import { useState } from "react";

import { AppLogo } from "./AppLogo";

export const AppHeader2 = () => {
  // Hooks
  const [closed, setClosed] = useState(false);

  // Handlers
  const onClose = () => {
    setClosed(false);
  };

  const onToggle = () => {
    setClosed(!closed);
  };
  
  return (
    <header className={classNames("pb-6 bg-white lg:pb-0", { closed })}>
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <nav className="flex items-center justify-between h-16 lg:h-20">
                <div className="flex-shrink-0">
                    <NavLink to="/" title="" className="flex">
                        <img className="w-auto h-8 lg:h-10" src="https://cdn.rareblocks.xyz/collection/celebration/images/logo.svg" alt="" />
                    </NavLink>
                </div>

                <button type="button" onClick={onToggle} className="md:hidden inline-flex p-2 text-black transition-all duration-200 rounded-md lg:hidden focus:bg-gray-100 hover:bg-gray-100">
                    <svg className="block w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M4 8h16M4 16h16" />
                    </svg>

                    <svg className="hidden w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="hidden lg:flex lg:items-center lg:ml-auto lg:space-x-10">
                    <NavLink to="/" title="" className="text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> About </NavLink>

                    <NavLink to="/blog" title="" className="text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Blog </NavLink>

                    <NavLink to="/portfolio" title="" className="text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Portfolio </NavLink>

                    <NavLink to="/resume" title="" className="text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Resume </NavLink>
                </div>

                <NavLink to="/login" title="" className="items-center justify-center hidden px-2 py-1 ml-10 text-base font-semibold text-white transition-all duration-200 bg-blue-600 border border-transparent rounded-md lg:inline-flex hover:bg-blue-700 focus:bg-blue-700" role="button"> Login </NavLink>
            </nav>

            {
                closed && (
                    <nav className="pt-4 pb-6 bg-white border border-gray-200 rounded-md shadow-md lg:hidden">
                        <div className="flow-root">
                            <ul className="flex flex-col px-6 -my-2 space-y-1">
                                <li>
                                    <NavLink to="/" onClick={onClose} prefetch="intent" title="" className="inline-flex py-2 text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> About </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/blog" onClick={onClose} prefetch="intent" title="" className="inline-flex py-2 text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Blog </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/portfolio" onClick={onClose} prefetch="intent" title="" className="inline-flex py-2 text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Portfolio </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/resume" onClick={onClose} prefetch="intent" title="" className="inline-flex py-2 text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Resume </NavLink>
                                </li>
                                <li>
                                    <div className="py-2">
                                        <NavLink to="/login" onClick={onClose} prefetch="intent" title="" className="inline-flex justify-center px-2 py-1 text-base font-semibold text-white transition-all duration-200 bg-blue-600 border border-transparent rounded-md tems-center hover:bg-blue-700 focus:bg-blue-700" role="button"> Login </NavLink>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </nav>
                )
            }
        </div>
    </header>
  )
}
