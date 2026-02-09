<template>
  <section class="container py-6">
    <div class="flex items-center gap-4 mb-4">
      <img :src="logo" alt="Logo" class="size-12" />
      <h1 class="text-2xl font-bold mb-0">
        Assessment Task
      </h1>
    </div>
    <a
      href="https://docs.google.com/document/d/1vBqBexgDLLfz4rgjkZZFgsJV9BuuxZX0Ft1KTBeCeHk/edit?tab=t.mwfdumpium99"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center gap-2 mb-6 px-4 py-2
             text-blue-600 dark:text-blue-400
             hover:text-blue-800 dark:hover:text-blue-300
             bg-blue-50 dark:bg-blue-900/20
             hover:bg-blue-100 dark:hover:bg-blue-900/30
             rounded-lg border border-blue-200 dark:border-blue-800
             transition-colors duration-200"
    >
      <span class="icon-[carbon--document] text-xl"></span>
      <span class="font-medium">Task Description</span>
      <span class="icon-[carbon--launch] text-sm"></span>
    </a>

    <div class="mb-8 p-6 border border-gray-300 dark:border-gray-700 rounded-lg">
      <div class="mb-4">
        <button class="btn btn-primary">
          <span class="icon-[carbon--wallet] text-2xl mr-2"></span>
          Connect Wallet
        </button>
      </div>

      <div class="mt-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-md text-sm">
        <p class="font-semibold mb-2">Features:</p>
        <ul class="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
        <li>Connect MetaMask</li>
        <li>Detect and handle unsupported / wrong networks</li>
        <li>
          Read and display:
          <ul class="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 ml-4" style="list-style-type: circle">
            <li>Beneficiary address</li>
            <li>Total vested amount</li>
            <li>Released amount</li>
            <li>Claimable (available) amount</li>
          </ul>
        </li>
        <li>Allow releasing vested ETH</li>
        <li>Handle:
          <ul class="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300 ml-4" style="list-style-type: circle">
            <li>Rejected transactions</li>
            <li>Reverted transactions</li>
            <li>Loading / pending states</li>
            <li>No-claimable-amount scenarios</li>
          </ul>
        </li>
      </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import logo from "@/assets/logo.png"
</script>
