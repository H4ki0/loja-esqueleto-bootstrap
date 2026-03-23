
document.addEventListener('DOMContentLoaded', function () {
    const ativaToast = document.getElementById('btn-check-mensagem');
    const mensagem = document.getElementById('mensagem-alerta');

    if (ativaToast) {
        const toast = new bootstrap.Toast(mensagem);

        ativaToast.addEventListener('click', function () {
            toast.show();
        })
    }
});