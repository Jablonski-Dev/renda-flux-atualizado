// --- Referências ---
const fotoUpload = document.getElementById('fotoUpload');
const fotoPreview = document.getElementById('fotoPreview');
const fotoTopo = document.getElementById('fotoTopo'); // imagem do topo

// Quando o usuário envia uma nova foto
if (fotoUpload) {
  fotoUpload.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);

      // Atualiza a imagem do formulário e do topo
      if (fotoPreview) fotoPreview.src = url;
      if (fotoTopo) fotoTopo.src = url;

      // Salva temporariamente na sessão
      sessionStorage.setItem('fotoPerfil', url);
    }
  });
}

// Quando a página carrega, recupera a foto salva da sessão
window.addEventListener('DOMContentLoaded', () => {
  const savedPhoto = sessionStorage.getItem('fotoPerfil');
  if (savedPhoto) {
    if (fotoPreview) fotoPreview.src = savedPhoto;
    if (fotoTopo) fotoTopo.src = savedPhoto;
  }
});
