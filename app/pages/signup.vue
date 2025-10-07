<script setup lang="ts">
import {AuthFormType} from '~/types/authFormType';
import { authClient } from '@/lib/client';
const session = authClient.useSession()

</script>

<template>
<div class="flex bg-black h-screen">

    <!--Sidebar-->
        <div class="w-[500px] h-screen bg-zinc-900 p-8 flex flex-col justify-center">
            <Logo/>
            <h1 class="text-white font-bold text-lg mt-8">Sign up for a free account</h1>
            <p class="text-white text-sm mt-0.5">Already registered? <span class="underline font-bold text-[#FFAC00]">Log in</span> to your account</p>
            <AuthForm :type="AuthFormType.SIGNUP" />
            
        </div>
    <!--/Sidebar-->
    <!--Note Introduction-->
        <div>
    
        </div>
    <!-- /Note Introduction-->
</div>
</template>

<style scoped>

</style>