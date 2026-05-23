async function sendMoney(from, to, amount) {
  const fromRef = doc(db, "users", from);
  const toRef = doc(db, "users", to);

  const fromSnap = await getDoc(fromRef);
  const toSnap = await getDoc(toRef);

  if (!fromSnap.exists() || !toSnap.exists()) {
    alert("Usuario no existe");
    return;
  }

  let fromData = fromSnap.data();
  let toData = toSnap.data();

  if (fromData.balance < amount) {
    alert("Saldo insuficiente");
    return;
  }

  // descontar
  fromData.balance -= amount;

  // sumar
  toData.balance += amount;

  // guardar cambios
  await updateDoc(fromRef, fromData);
  await updateDoc(toRef, toData);

  alert("Transferencia realizada ✅");
}