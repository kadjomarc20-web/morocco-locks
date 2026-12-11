import "server-only";
import { revalidateTag } from "next/cache";
import { TAG_SALON } from "@/lib/donnees";

/** Après une modification : le site public affiche tout de suite la nouvelle version. */
export const rafraichirSite = () => revalidateTag(TAG_SALON, { expire: 0 });
