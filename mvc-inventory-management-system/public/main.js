function deleteProduct(id) {
  const isConfirmed = confirm('Are you sure you want to delete this product?');

  if (!isConfirmed) {
    return;
  }

  fetch(`/delete-product/${id}`, {
    method: 'POST',
  }).then((response) => {
    if (response.ok) {
      window.location.reload();
    }
  });
}
