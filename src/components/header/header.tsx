import { component$, useContext } from "@builder.io/qwik";
import "./header.scss";
import { BurgerNavContext } from "../burger-nav/context/burger-nav.context";


const Header = component$(() => {

    const burgerNavStore = useContext(BurgerNavContext); 
    return (
        <div class="header">
            <a>
                <img src="/images/logo.svg" alt="tesla-logo" />
            </a>
            <ul class="nav-list left">
                <li><a href="#">Model S</a></li>
                <li><a href="#">Model 3</a></li>
                <li><a href="#">Model X</a></li>
                <li><a href="#">Model Y</a></li>
            </ul>
            <ul class="nav-list right">
                <li><a href="#">Shop</a></li>
                <li><a href="#">Tesla Account</a></li>
                <li class="menu-icon" onClick$={() => burgerNavStore.onOpen()}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>

                </li>
            </ul>
        </div>
    )
})


export default Header;