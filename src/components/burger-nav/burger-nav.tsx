import { component$, useContext } from "@builder.io/qwik";
import { BurgerNavContext } from "./context/burger-nav.context";
import "./burger-nav.scss";

const BurgerNav = component$(() => {

    const burgerNavStore = useContext(BurgerNavContext);
    
    return (
        <div class="burger-nav" style={{transform: `translateX(${burgerNavStore.isOpen ? '0' : '100%'})`}}>
            <div class="btn-container">
                <button class="close-btn" onClick$={() => burgerNavStore.onClose()}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <ul>
                <li><a href="#">Existing Inventory</a></li>
                <li><a href="#">Used Inventory</a></li>
                <li><a href="#">Trade-In</a></li>
                <li><a href="#">Cybertruck</a></li>
                <li><a href="#">Roadster</a></li>
            </ul>
        </div>
    )
})

export default BurgerNav;