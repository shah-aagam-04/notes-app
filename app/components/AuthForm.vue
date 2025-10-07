<script setup lang="ts">
import * as z from 'zod';
import type {FormSubmitEvent} from "#ui/types";
import {useToast} from "#imports";
import {AuthFormType} from "~/types/authFormType";

defineProps<{
    type: AuthFormType.LOGIN | AuthFormType.SIGNUP
}>();



const schema = z.object({
    email: z.email('Invalid email'),
    password: z.string('Password is Required').min(8, 'Must be at least 8 characters')
})
type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
    email: undefined,
    password: undefined
})

const toast = useToast()
async function onSubmit(event: FormSubmitEvent<Schema>){
    toast.add({title: "Success", description: "The form has been submitted.", })
    console.log(event.data)
}
</script>

<template>
    <UForm :schema="schema" :state="state" @submit.prevent="onSubmit" class="mt-4 space-y-4">
        <UFormField label="Email Address" name="email" :ui="{
            label: 'text-white block font-medium'
        }">
            <UInput class="w-[375px] " variant="subtle" v-model="state.email" placeholder="you@example.com"/>
        </UFormField>
        <UFormField label="Password" name="password" :ui="{
            label: 'text-white block font-medium'
        }" >
            <UInput class="w-[375px]" variant="subtle" v-model="state.password" type="password" placeholder="*********" />
        </UFormField>
        <UButton type="submit"
            class="mt-2 rounded-2xl bg-[#FFAC00] hover:bg-[#FFAC00]/50 font-bold text-[#4B360A] w-[375px] justify-center " 
            trailing-icon="i-lucide-arrow-right">{{type}} </UButton
        >
    </UForm>
</template>

<style scoped>

</style>