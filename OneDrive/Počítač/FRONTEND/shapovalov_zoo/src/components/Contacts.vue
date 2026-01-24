<script>
export default { name: "Contacts" }
</script>

<template>
  <div class="container mt-5">
    <h2 class="mb-4 text-center text-success fw-bold">Contacts</h2>

    <div class="row justify-content-center">
      <div class="col-md-6">

        <div class="contact-card p-4 rounded shadow-sm">
          <ul class="list-unstyled mb-0">
            <li class="mb-2">
              <strong>Address:</strong> ulica Zoova, 42, Nitra
            </li>
            <li class="mb-2">
              <strong>Number:</strong> +420 420 420 420
            </li>
            <li class="mb-2">
              <strong>Email:</strong> zoopark@park.zoo
            </li>
          </ul>

          <div class="mt-4 text-center">
            <h5 class="mb-3">Social Media</h5>
            <a href="#" class="btn btn-outline-primary btn-sm mx-1">Facebook</a>
            <a href="#" class="btn btn-outline-info btn-sm mx-1">Twitter</a>
            <a href="#" class="btn btn-outline-danger btn-sm mx-1">Instagram</a>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

