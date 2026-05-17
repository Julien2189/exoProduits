const produits = [
  { nom: "MacBook", prix: 1200 },
  { nom: "Souris", prix: 20 },
  { nom: "Clavier", prix: 50 }
];

const recherche = "mac";

const result = produits.filter((produit ,index) => {
    
  return produit.nom.toLowerCase().includes(recherche) ;
});

console.log(result);