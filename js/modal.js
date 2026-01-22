(() => {
  const refs = {
    // Додати атрибут data-modal-open на кнопку відкриття
    openModalBtn: Object.fromEntries(Array.from(document.querySelectorAll("[data-modal-open]")).map(x => [x.dataset.modalOpen, x])),
    // Додати атрибут data-modal-close на кнопку закриття
    closeModalBtn: Object.fromEntries(Array.from(document.querySelectorAll("[data-modal-close]")).map(x => [x.dataset.modalClose, x])),
    // Додати атрибут data-modal на бекдроп модалки
    modal: Array.from(document.querySelectorAll("[data-modal]")).map(x => [x.dataset.modal, x]),
  };

  refs.modal.forEach((m) => {
    refs.openModalBtn[m[0]]?.addEventListener("click", toggleModal.bind(undefined, m[1]));
    refs.closeModalBtn[m[0]]?.addEventListener("click", toggleModal.bind(undefined, m[1]));
  });

  function toggleModal(modal) {
    // is-open це клас який буде додаватися/забиратися на бекдроп при натисканні на кнопки
    modal.classList.toggle("is-open");
  }
})();