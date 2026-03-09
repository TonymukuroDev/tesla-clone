import { createContextId } from "@builder.io/qwik";
import { BurgerNavStoreType } from "../types/burger-nav";


export const BurgerNavContext = createContextId<BurgerNavStoreType>('burger-nav-context');