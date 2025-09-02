import { createContext, useState } from "react";

export const FavoritesContext = createContext({
    ids: [],
    addFavorite: (id) => {},
    removeFavorite: (id) => {},
});

function FavoritesContextProvider({ children }) {
    const [favoriteMealIds, setFavoriteMealIds] = useState([]); // useState import edilmeli ve isim düzeltmesi

    function addFavorite(id) {
        setFavoriteMealIds((currentFavIds) => [...currentFavIds, id]); // setFavoriteMealIds olmalı
    }

    function removeFavorite(id) {
        setFavoriteMealIds((currentFavIds) => 
        currentFavIds.filter((mealId) => mealId !== id)
     ); // setFavoriteMealIds olmalı
    }

    const value = {
        ids: favoriteMealIds,
        addFavorite: addFavorite,
        removeFavorite: removeFavorite
    };
    
    return (
        <FavoritesContext.Provider 
        value={value}> 
            {children}
        </FavoritesContext.Provider>
    );
}


export default FavoritesContextProvider;