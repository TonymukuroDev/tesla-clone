import { QRL } from "@builder.io/qwik";

export type BurgerNavStoreType = {
    isOpen: boolean;
    onOpen: QRL<() => void>;
    onClose: QRL<() => void>;
}