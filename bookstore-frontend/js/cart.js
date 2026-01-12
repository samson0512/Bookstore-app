let cartItemCount = 0; // 🔴 track cart state

async function loadCart() {
  try {
    const cart = await apiRequest("/cart");
    const container = document.getElementById("cartItems");

    let subtotal = 0;
    container.innerHTML = "";

    cartItemCount = cart.length; // ✅ update count

    if (!cart || cart.length === 0) {
      container.innerHTML = "<p>Your cart is empty</p>";
      updateSummary(0);
      return;
    }

    cart.forEach(item => {
      const title = item.book?.title;
      const price = item.book?.price;
      const quantity = item.quantity || 1;

      if (!title || !price) return;

      const itemTotal = price * quantity;
      subtotal += itemTotal;

      container.innerHTML += `
        <div class="cart-item">
          <span>${title} × ${quantity}</span>
          <span>₹${itemTotal}</span>
          <button onclick="removeItem(${item.id})">Remove</button>
        </div>
      `;
    });

    updateSummary(subtotal);
  } catch (err) {
    console.error("Error loading cart:", err);
  }
}

function updateSummary(subtotal) {
  document.getElementById("subtotal").innerText = `₹${subtotal}`;
  document.getElementById("total").innerText = `₹${subtotal}`;
}

async function removeItem(id) {
  try {
    await apiRequest(`/cart/${id}`, "DELETE");
    loadCart(); // refresh
  } catch (err) {
    console.error("Error removing item:", err);
  }
}

async function checkout() {
  const name = document.getElementById("customerName").value.trim();

  if (!name) {
    alert("Please enter your name");
    return;
  }

  try { 
    const order = await apiRequest(
      `/order/checkout?customerName=${encodeURIComponent(name)}`,
      "POST"
    );

    alert("Order placed successfully!");
    window.location.href = `order-success.html?id=${order.id}`;
  } catch (err) {
    alert("Checkout failed");
  }
}


loadCart();
