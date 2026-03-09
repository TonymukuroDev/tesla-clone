import { $, component$, Slot, useContextProvider, useStore } from "@builder.io/qwik";
import BurgerNav from "~/components/burger-nav/burger-nav";
import { BurgerNavContext } from "~/components/burger-nav/context/burger-nav.context";
import { BurgerNavStoreType } from "~/components/burger-nav/types/burger-nav";
import Header from "~/components/header/header";

export default component$(() => {

    const burgerNavStore = useStore<BurgerNavStoreType>({
        isOpen: false,
        onOpen: $(function (this: BurgerNavStoreType) {
            this.isOpen = true;
        }),
        onClose: $(function (this: BurgerNavStoreType) {
            this.isOpen = false;
        })
    })


    useContextProvider(BurgerNavContext,burgerNavStore);


    return (
        <div class="app">
            <Header/>
            <BurgerNav/>
            <Slot/>
        </div>
    )
})