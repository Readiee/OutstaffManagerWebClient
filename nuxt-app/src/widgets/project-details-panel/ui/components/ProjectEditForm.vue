<script setup lang="ts">
const titleModel = defineModel<string>('title');
const descriptionModel = defineModel<string>('description');
const startDateModel = defineModel<Date | null>('startDate');
const endDateModel = defineModel<Date | null>('endDate');

const emit = defineEmits<{
    (e: 'update', data: { [key: string]: any }): void;
}>();
</script>

<template>
    <div class="space-y-4 mb-6">
        <div>
            <label class="block text-sm font-medium mb-1">Название:</label>
            <InputText 
                v-model="titleModel" 
                class="w-full"
                @blur="emit('update', { title: titleModel })"
            />
        </div>
        
        <div>
            <label class="block text-sm font-medium mb-1">Описание:</label>
            <Textarea 
                v-model="descriptionModel" 
                class="w-full resize-none"
                rows="3"
                :maxlength="200"
                @blur="emit('update', { description: descriptionModel })"
            />
            <div class="text-right text-xs text-surface-400">
                {{ descriptionModel?.length || 0 }} / 200
            </div>
        </div>
        
        <div class="flex flex-row gap-4">
            <div>
                <label class="block text-sm font-medium mb-1">Дата начала:</label>
                <DatePicker 
                    v-model="startDateModel" 
                    class="w-full"
                    dateFormat="dd.mm.yy"
                    placeholder="Выберите дату"
                    :minDate="new Date()"
                    @update:modelValue="emit('update', { startDate: startDateModel })"
                />
            </div>
            <div>
                <label class="block text-sm font-medium mb-1">Дата окончания:</label>
                <DatePicker 
                    v-model="endDateModel" 
                    class="w-full"
                    dateFormat="dd.mm.yy"
                    placeholder="Выберите дату"
                    :minDate="startDateModel || new Date()"
                    @update:modelValue="emit('update', { endDate: endDateModel })"
                />
            </div>
        </div>
    </div>
</template>
