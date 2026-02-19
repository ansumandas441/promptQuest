"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { cn } from "@/utils/cn";
import type { DragAndDropExercise } from "@/types/game";

function SortableItem({ id, text, disabled }: { id: string; text: string; disabled?: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id, disabled });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "flex items-center gap-3 rounded-lg border p-3 text-sm transition-all select-none",
        isDragging
          ? "z-10 border-blue-500 bg-blue-500/20 text-white shadow-lg shadow-blue-500/20"
          : "border-slate-700 bg-slate-800/50 text-slate-300",
        !disabled && "cursor-grab active:cursor-grabbing hover:border-slate-500"
      )}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded bg-slate-700 text-xs text-slate-400">
        ⠿
      </span>
      {text}
    </div>
  );
}

export function DragAndDrop({
  exercise,
  onSubmit,
  disabled,
}: {
  exercise: DragAndDropExercise;
  onSubmit: (order: string[]) => void;
  disabled?: boolean;
}) {
  // Shuffle items initially using a deterministic shuffle based on item count
  const [items, setItems] = useState(() => {
    const shuffled = [...exercise.items];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = (i * 7 + 3) % (i + 1);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setItems((prev) => {
        const oldIndex = prev.findIndex((item) => item.id === active.id);
        const newIndex = prev.findIndex((item) => item.id === over.id);
        return arrayMove(prev, oldIndex, newIndex);
      });
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">{exercise.instruction}</p>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={items.map((i) => i.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {items.map((item) => (
              <SortableItem
                key={item.id}
                id={item.id}
                text={item.text}
                disabled={disabled}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      <button
        onClick={() => onSubmit(items.map((i) => i.id))}
        disabled={disabled}
        className="mt-2 rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Submit Order
      </button>
    </div>
  );
}
