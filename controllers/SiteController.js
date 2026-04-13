import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
    res.render('index');
});

router.get('/temporada1', (req, res) => {
    res.render('temporadas/temp1');
});

router.get('/eg/filme', (req, res) => {    
    res.render('eg/filme');
});

router.get('/eg/mini', (req, res) => {
    res.render('eg/mini');
});


router.get('/personagens', (req, res) => {
    const personagens = [
        { 
            nome: "Twilight Sparkle", 
            tipo: "Alicórnio", 
            elemento: "Magia",
            imagem:"/imgs/twilight_site.jpg"
        },
        { 
            nome: "Applejack", 
            tipo: "Pônei Terrestre", 
            elemento: "Honestidade",
            imagem: "/imgs/apple_jack_site.jpg" 
        },
         { 
            nome: "Fluttershy", 
            tipo: "Pegasus", 
            elemento: "Bondade",
            imagem: "/imgs/fluttershy_site.jpg" 
        },
        { 
            nome: "Pinkie pie", 
            tipo: "Pônei Terrestre", 
            elemento: "Riso",
            imagem: "/imgs/pinkie_site.jpg" 
        },
        { 
            nome: "Rarity", 
            tipo: "unicórnio", 
            elemento: "Generosidade",
            imagem: "/imgs/rarity_site.jpg" 
        },
                { 
            nome: "Rainbow Dash", 
            tipo: "Pegasus", 
            elemento: " Lealdade ",
            imagem: "/imgs/rainbow_site.jpg" 
        },
        
    ];

res.render('personagens/tabela_personagens', { lista: personagens });
});

// Rota perfil
router.get('/perfil', (req, res) => {
    const dadosUsuario = {
        nome: "Mayra Coutinho",
        membroDesde: "2026",
        biografia: "Estudante de desenvolvimento web, criando um projeto inspirado no universo de My Little Pony."
    };
    
    res.render('perfil/perfil', { usuario: dadosUsuario }); 
});
export default router; 