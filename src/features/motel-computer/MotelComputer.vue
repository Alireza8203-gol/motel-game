<template>
  <div class="computer">
    <RetroTabs v-model="activeTab" :tabs="tabs" />

    <div class="computer__screen" role="tabpanel">
      <ul v-if="activeTab === 'rooms'" class="computer__list">
        <li v-for="room in rooms" :key="room.id">
          <button
            class="computer__row"
            type="button"
            @click="openDetails(room.id)"
          >
            <span>ROOM {{ room.roomNumber }}</span>
            <span>{{ room.roomType.toUpperCase() }}</span>
            <span>${{ room.pricePerNight }}/night</span>
            <span
              v-if="room.status === 'out_of_service'"
              class="computer__flag"
            >
              OUT OF SERVICE
            </span>
          </button>
        </li>
      </ul>

      <template v-else-if="activeTab === 'bookings'">
        <p v-if="!reservations.length">NO BOOKINGS</p>
        <ul v-else class="computer__list">
          <li v-for="res in reservations" :key="res.id" class="computer__row">
            <span>ROOM {{ roomNumber(res.roomId) }}</span>
            <span>{{ res.guestName }}</span>
            <span>{{ res.checkIn }} to {{ res.checkOut }}</span>
          </li>
        </ul>
      </template>

      <template v-else>
        <p v-if="!selectedRoom">
          Tap a room in the ROOMS tab to see its details.
        </p>
        <template v-else>
          <h3 class="computer__heading">ROOM {{ selectedRoom.roomNumber }}</h3>
          <p>{{ selectedRoom.description }}</p>
          <p>Type: {{ selectedRoom.roomType }}</p>
          <p>Sleeps: {{ selectedRoom.capacity }}</p>
          <p>Beds: {{ selectedRoom.beds }}</p>
          <p>Facilities: {{ facilitiesText(selectedRoom) }}</p>
          <p>Price: ${{ selectedRoom.pricePerNight }} per night</p>

          <h3 class="computer__heading">PRICE CALCULATOR</h3>
          <div class="computer__stepper">
            <RetroButton
              :disabled="nights <= 1"
              aria-label="Fewer nights"
              @click="nights--"
            >
              −
            </RetroButton>
            <span>{{ nights }} {{ nights === 1 ? "night" : "nights" }}</span>
            <RetroButton
              :disabled="nights >= 14"
              aria-label="More nights"
              @click="nights++"
            >
              +
            </RetroButton>
          </div>
          <p>TOTAL: ${{ total }}</p>
        </template>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from "vue";
import RetroButton from "@/components/retro/RetroButton.vue";
import RetroTabs from "@/components/retro/RetroTabs.vue";
import { calculateTotal } from "@/features/booking/bookingRules";
import type { Reservation, Room } from "@/types/content";

const props = defineProps<{
  rooms: Room[];
  reservations: Reservation[];
}>();

const tabs = [
  { id: "rooms", label: "Rooms" },
  { id: "bookings", label: "Bookings" },
  { id: "details", label: "Details" },
];

const activeTab = ref("rooms");
const selectedRoomId = ref<string | null>(null);
const nights = ref(1);

const selectedRoom = computed(
  () => props.rooms.find((r) => r.id === selectedRoomId.value) ?? null,
);
const total = computed(() =>
  selectedRoom.value ? calculateTotal(selectedRoom.value, nights.value) : 0,
);

function openDetails(roomId: string) {
  selectedRoomId.value = roomId;
  activeTab.value = "details";
}

function roomNumber(roomId: string): string {
  return props.rooms.find((r) => r.id === roomId)?.roomNumber ?? "?";
}

function facilitiesText(room: Room): string {
  return room.facilities.map((f) => f.replaceAll("_", " ")).join(", ");
}
</script>

<style scoped>
.computer__screen {
  min-height: 240px;
  padding: 12px;
  background: #1f2a24;
  color: #9fe3a8;
  border: 2px solid var(--bevel-dark);
}

.computer__screen p {
  margin: 0 0 6px;
}

.computer__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.computer__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
  width: 100%;
  min-height: var(--tap-size);
  padding: 8px 0;
  font: inherit;
  color: inherit;
  text-align: left;
  background: none;
  border: none;
  border-bottom: 1px dashed #4f7a5a;
}

button.computer__row {
  cursor: pointer;
}

.computer__row:focus-visible {
  outline: 3px solid #9fe3a8;
  outline-offset: -3px;
}

.computer__flag {
  color: #ffb36b;
}

.computer__heading {
  margin: 12px 0 8px;
}

.computer__stepper {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}
</style>
