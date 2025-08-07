const upload = document.getElementById('upload');
const gallery = document.getElementById('gallery');
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');

let images = [];
let currentIndex = 0;

upload.addEventListener('change', e => {
  [...e.target.files].forEach(file => {
    const reader = new FileReader();
    reader.onload = () => {
      images.push(reader.result);
      displayImages();
    };
    reader.readAsDataURL(file);
  });
});

function displayImages() {
  gallery.innerHTML = '';
  images.forEach((src, index) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.setAttribute('draggable', true);
    item.dataset.index = index;

    const img = document.createElement('img');
    img.src = src;
    img.onclick = () => openModal(index);

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.innerHTML = '×';
    del.onclick = (e) => {
      e.stopPropagation();
      images.splice(index, 1);
      displayImages();
    };

    item.appendChild(img);
    item.appendChild(del);
    gallery.appendChild(item);

    // Drag events
    item.addEventListener('dragstart', dragStart);
    item.addEventListener('dragover', dragOver);
    item.addEventListener('drop', drop);
    item.addEventListener('dragend', dragEnd);
  });
}

// Modal functions
function openModal(index) {
  currentIndex = index;
  modalImage.src = images[currentIndex];
  modal.classList.add('show');
}

function closeModal() {
  modal.classList.remove('show');
}

function showPrev() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  modalImage.src = images[currentIndex];
}

function showNext() {
  currentIndex = (currentIndex + 1) % images.length;
  modalImage.src = images[currentIndex];
}

// Close modal on outside click
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (modal.classList.contains('show')) {
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'Escape') closeModal();
  }
});

// Drag-and-drop logic
let draggedIndex = null;

function dragStart(e) {
  draggedIndex = +e.currentTarget.dataset.index;
  e.currentTarget.classList.add('dragging');
}

function dragEnd(e) {
  e.currentTarget.classList.remove('dragging');
}

function dragOver(e) {
  e.preventDefault(); 
}

function drop(e) {
  e.preventDefault();
  const dropTarget = e.currentTarget;
  const dropIndex = +dropTarget.dataset.index;

  if (draggedIndex !== null && dropIndex !== draggedIndex) {
    const draggedImage = images.splice(draggedIndex, 1)[0];
    images.splice(dropIndex, 0, draggedImage);
    displayImages(); 
  }

  draggedIndex = null;
}
