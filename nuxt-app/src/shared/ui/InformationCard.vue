<script setup lang="ts">
import TheInputField from "#shared/ui/TheInputField.vue";

const MockInformation = ref({
    title: "Senior Full-Stack Developer",
    additionalInfo: "2022 - Сейчас",
    subtitle: "Tech Solutions Inc. | New York, NY",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit."
})

type ROLE = 'one'| "two" | "three";

const OBJECT: = {
    one: <div></div>,
    two: <div></div>>
    three: <div></div>
}

OBJECT[one];

</script>

<template>
    <Card class="rounded-lg!">
        <template #title>
            <div class="flex flex-row justify-between items-center gap-8">
                <TheInputField class="grow shrink font-medium text-md" :defaultValue="MockInformation.title" />
                <TheInputField class="text-sm w-fit" :defaultValue="MockInformation.additionalInfo" disabled/>
            </div>
        </template>
        <template #subtitle>
            <div class="font-light">
                <TheInputField class="text-xl w-full" :defaultValue="MockInformation.subtitle" />
            </div>
        </template>
        <template #content>
            <Textarea unstyled :value="MockInformation.text"
            class=" w-full"
            />
<!--            <div class="bg-amber-600 p-4 border-2 border-0 rounded-md">-->
<!--                {{MockInformation.text}}-->
<!--            </div>-->
<!--            <InputText-->
<!--                :value="props.defaultValue"-->
<!--            />-->
        </template>
    </Card>
</template>

<style scoped>

</style>
