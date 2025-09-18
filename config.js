const { createClient } = window.supabase;

const SUPABASE_URL = "https://cqsllvthvtgvsjvhlsmj.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNxc2xsdnRodnRndnNqdmhsc21qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMDQyMzUsImV4cCI6MjA3MzY4MDIzNX0.N24S2uhxPIbPafWXmgUUJCJNQkXGkSGUJCxRl6lU5yk";

//Credenciais para fazer a ligação com o SUPABASE
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

//Busca os valores das caixas de email e password ao carregar no botão de login
document.getElementById("login").addEventListener("click", async function () {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    
    try {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
        });

        //Vai confirmar se já fez ou não o login
        if (error) {
            console.error("Erro ao registrar:", error.message);
            alert("Erro ao registrar: " + error.message);
        }else{
            console.log("Usuário registrado com sucesso:", data);
            alert("Usuário registrado com sucesso! Verifique seu email para confirmar.");       
        }
    } catch (error){
        console.log('Erro ao criar o Utilizador:', error.message);
    }
});