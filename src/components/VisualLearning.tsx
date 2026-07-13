import React, { useState, useEffect } from "react";
import { 
  Play, 
  RefreshCw, 
  Plus, 
  Trash, 
  ArrowRight, 
  Layers, 
  HelpCircle,
  Database,
  Cpu,
  Flame
} from "lucide-react";

interface VisualLearningProps {
  initialAnimation?: string;
}

export default function VisualLearning({ initialAnimation }: VisualLearningProps) {
  const [activeVisualizer, setActiveVisualizer] = useState<"queue" | "stack" | "linkedlist" | "sort" | "memory">(
    (initialAnimation as any) || "sort"
  );

  // ----------------------------------------------------
  // STACK STATE & LOGIC
  // ----------------------------------------------------
  const [stack, setStack] = useState<number[]>([30, 20, 10]);
  const [stackInput, setStackInput] = useState("");
  const [stackPointer, setStackPointer] = useState<number>(2);

  const handlePush = () => {
    const val = parseInt(stackInput);
    if (isNaN(val)) return;
    if (stack.length >= 6) {
      alert("Stack Overflow (Stack Max Capacity Reached!)");
      return;
    }
    setStack([val, ...stack]);
    setStackPointer(0);
    setStackInput("");
  };

  const handlePop = () => {
    if (stack.length === 0) {
      alert("Stack Underflow (Stack is Empty!)");
      return;
    }
    const poppedVal = stack[0];
    setStack(stack.slice(1));
    setStackPointer(0);
  };

  // ----------------------------------------------------
  // QUEUE STATE & LOGIC
  // ----------------------------------------------------
  const [queue, setQueue] = useState<number[]>([10, 20, 30]);
  const [queueInput, setQueueInput] = useState("");

  const handleEnqueue = () => {
    const val = parseInt(queueInput);
    if (isNaN(val)) return;
    if (queue.length >= 6) {
      alert("Queue Full (Capacity Reached!)");
      return;
    }
    setQueue([...queue, val]);
    setQueueInput("");
  };

  const handleDequeue = () => {
    if (queue.length === 0) {
      alert("Queue Underflow (Queue is Empty!)");
      return;
    }
    setQueue(queue.slice(1));
  };

  // ----------------------------------------------------
  // SORT STATE & LOGIC
  // ----------------------------------------------------
  const [sortArray, setSortArray] = useState<number[]>([40, 70, 90, 20, 50, 10]);
  const [sortingIndices, setSortingIndices] = useState<number[]>([]);
  const [isSorted, setIsSorted] = useState(false);
  const [stepCount, setStepCount] = useState(0);

  const resetSortArray = () => {
    setSortArray([40, 70, 90, 20, 50, 10]);
    setSortingIndices([]);
    setIsSorted(false);
    setStepCount(0);
  };

  const triggerBubbleSortStep = () => {
    let arr = [...sortArray];
    let swapped = false;
    let stepPerformed = false;

    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] > arr[i + 1]) {
        // Swap values
        let temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
        setSortingIndices([i, i + 1]);
        setSortArray(arr);
        setStepCount(prev => prev + 1);
        stepPerformed = true;
        swapped = true;
        break;
      }
    }

    if (!swapped) {
      setIsSorted(true);
      setSortingIndices([]);
    }
  };

  // ----------------------------------------------------
  // LINKED LIST STATE & LOGIC
  // ----------------------------------------------------
  const [linkedList, setLinkedList] = useState<number[]>([10, 20, 30]);
  const [listInput, setListInput] = useState("");

  const addNodeToEnd = () => {
    const val = parseInt(listInput);
    if (isNaN(val)) return;
    setLinkedList([...linkedList, val]);
    setListInput("");
  };

  const deleteNodeFromStart = () => {
    if (linkedList.length === 0) return;
    setLinkedList(linkedList.slice(1));
  };

  // ----------------------------------------------------
  // MEMORY ALLOCATION STATE & LOGIC
  // ----------------------------------------------------
  const [memoryBlocks, setMemoryBlocks] = useState([
    { id: 1, size: 100, occupied: 0, process: "" },
    { id: 2, size: 500, occupied: 0, process: "" },
    { id: 3, size: 200, occupied: 0, process: "" },
    { id: 4, size: 300, occupied: 0, process: "" },
    { id: 5, size: 600, occupied: 0, process: "" }
  ]);
  const [requestSize, setRequestSize] = useState("");
  const [allocationPolicy, setAllocationPolicy] = useState<"first" | "best" | "worst">("first");

  const resetMemory = () => {
    setMemoryBlocks([
      { id: 1, size: 100, occupied: 0, process: "" },
      { id: 2, size: 500, occupied: 0, process: "" },
      { id: 3, size: 200, occupied: 0, process: "" },
      { id: 4, size: 300, occupied: 0, process: "" },
      { id: 5, size: 600, occupied: 0, process: "" }
    ]);
    setRequestSize("");
  };

  const handleAllocateMemory = () => {
    const size = parseInt(requestSize);
    if (isNaN(size) || size <= 0) return;

    let targetBlockIdx = -1;

    if (allocationPolicy === "first") {
      // Find first block with size >= requested and not occupied
      targetBlockIdx = memoryBlocks.findIndex(b => b.size >= size && b.occupied === 0);
    } else if (allocationPolicy === "best") {
      // Find block with minimum size difference
      let minDiff = Infinity;
      memoryBlocks.forEach((b, idx) => {
        if (b.size >= size && b.occupied === 0) {
          const diff = b.size - size;
          if (diff < minDiff) {
            minDiff = diff;
            targetBlockIdx = idx;
          }
        }
      });
    } else if (allocationPolicy === "worst") {
      // Find block with maximum size difference
      let maxDiff = -1;
      memoryBlocks.forEach((b, idx) => {
        if (b.size >= size && b.occupied === 0) {
          const diff = b.size - size;
          if (diff > maxDiff) {
            maxDiff = diff;
            targetBlockIdx = idx;
          }
        }
      });
    }

    if (targetBlockIdx === -1) {
      alert("No available Memory block fits this request size.");
      return;
    }

    const updated = [...memoryBlocks];
    updated[targetBlockIdx] = {
      ...updated[targetBlockIdx],
      occupied: size,
      process: `P${Math.floor(Math.random() * 100) + 1}`
    };
    setMemoryBlocks(updated);
    setRequestSize("");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="font-display font-black text-3xl text-white">Dynamic Visual Lab</h2>
        <p className="text-slate-400 text-sm">Interactive step-by-step memory and structures animations mapped to the official KTU syllabus requirements.</p>
      </div>

      {/* Select Visualizer Tab Menu */}
      <div className="flex items-center space-x-1 border-b border-white/5 overflow-x-auto whitespace-nowrap pb-px">
        <button
          onClick={() => setActiveVisualizer("sort")}
          className={`px-5 py-3 text-sm font-semibold transition border-b-2 ${
            activeVisualizer === "sort" 
              ? "border-blue-500 text-blue-400 font-bold" 
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          Bubble Sort Visualization
        </button>

        <button
          onClick={() => setActiveVisualizer("queue")}
          className={`px-5 py-3 text-sm font-semibold transition border-b-2 ${
            activeVisualizer === "queue" 
              ? "border-blue-500 text-blue-400 font-bold" 
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          Queue FIFO Node Array
        </button>

        <button
          onClick={() => setActiveVisualizer("stack")}
          className={`px-5 py-3 text-sm font-semibold transition border-b-2 ${
            activeVisualizer === "stack" 
              ? "border-blue-500 text-blue-400 font-bold" 
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          Stack LIFO Stackframe
        </button>

        <button
          onClick={() => setActiveVisualizer("linkedlist")}
          className={`px-5 py-3 text-sm font-semibold transition border-b-2 ${
            activeVisualizer === "linkedlist" 
              ? "border-blue-500 text-blue-400 font-bold" 
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          Linked List Nodes
        </button>

        <button
          onClick={() => setActiveVisualizer("memory")}
          className={`px-5 py-3 text-sm font-semibold transition border-b-2 ${
            activeVisualizer === "memory" 
              ? "border-blue-500 text-blue-400 font-bold" 
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          Memory Allocation Fits
        </button>
      </div>

      {/* Interactive Visual Stage */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* The Live Interactive Canvas Stage */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-8 min-h-[380px] flex flex-col justify-between relative overflow-hidden">
          
          {/* Active Canvas Renders */}
          <div className="flex-1 flex items-center justify-center py-8">
            
            {/* 1. BUBBLE SORT */}
            {activeVisualizer === "sort" && (
              <div className="w-full max-w-md space-y-8 text-center">
                <div className="flex items-end justify-center space-x-3 h-48 px-4">
                  {sortArray.map((val, idx) => {
                    const isActive = sortingIndices.includes(idx);
                    return (
                      <div key={idx} className="flex flex-col items-center flex-1">
                        <div 
                          className={`w-full rounded-t-lg transition-all duration-300 ${
                            isActive 
                              ? "bg-amber-400 shadow-lg shadow-amber-500/25" 
                              : isSorted 
                              ? "bg-emerald-500" 
                              : "bg-blue-600 hover:bg-blue-500"
                          }`}
                          style={{ height: `${val * 1.5}px` }}
                        />
                        <span className="text-xs font-mono font-semibold text-slate-400 mt-2">{val}</span>
                      </div>
                    );
                  })}
                </div>
                {isSorted && (
                  <p className="text-xs text-emerald-400 font-semibold uppercase tracking-widest animate-bounce">
                    ✨ Array is fully sorted in {stepCount} swaps!
                  </p>
                )}
              </div>
            )}

            {/* 2. QUEUE STAGE */}
            {activeVisualizer === "queue" && (
              <div className="space-y-8 w-full max-w-md">
                <div className="flex items-center justify-center space-x-2 border-2 border-dashed border-white/10 p-6 rounded-2xl min-h-[120px]">
                  {queue.length > 0 ? (
                    queue.map((val, idx) => {
                      const isFront = idx === 0;
                      const isRear = idx === queue.length - 1;
                      return (
                        <div key={idx} className="flex flex-col items-center">
                          <div className="px-4 py-3 bg-blue-600 border border-blue-500 text-white font-mono font-bold rounded-xl shadow-lg relative min-w-[50px] text-center">
                            {val}
                            {isFront && (
                              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] bg-red-500/10 text-red-400 border border-red-500/20 px-1.5 py-0.5 rounded font-bold uppercase">FRONT</span>
                            )}
                            {isRear && (
                              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded font-bold uppercase">REAR</span>
                            )}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <span className="text-slate-500 text-xs">Queue Empty (Underflow)</span>
                  )}
                </div>
              </div>
            )}

            {/* 3. STACK STAGE */}
            {activeVisualizer === "stack" && (
              <div className="flex items-center justify-center space-x-12 w-full max-w-sm">
                {/* The vertical Stack cylinder */}
                <div className="border-4 border-t-0 border-white/20 w-36 h-64 flex flex-col justify-end p-2 space-y-2 rounded-b-3xl bg-white/5 backdrop-blur-md">
                  {stack.length > 0 ? (
                    stack.map((val, idx) => {
                      const isTop = idx === 0;
                      return (
                        <div 
                          key={idx} 
                          className={`py-3 text-center text-xs font-mono font-bold rounded-xl border transition ${
                            isTop 
                              ? "bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-500/25 relative" 
                              : "bg-white/5 border-white/5 text-slate-400 backdrop-blur-md"
                          }`}
                        >
                          {val}
                          {isTop && (
                            <span className="absolute -left-12 top-1/2 -translate-y-1/2 text-[9px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20 px-1 py-0.5 rounded">TOP</span>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <span className="text-slate-400 text-xs text-center pb-24 block font-mono">Stack Empty</span>
                  )}
                </div>
              </div>
            )}

            {/* 4. LINKED LIST STAGE */}
            {activeVisualizer === "linkedlist" && (
              <div className="flex items-center justify-center flex-wrap gap-y-8 gap-x-2 w-full max-w-2xl px-4">
                {linkedList.length > 0 ? (
                  linkedList.map((val, idx) => {
                    const isLast = idx === linkedList.length - 1;
                    return (
                      <div key={idx} className="flex items-center">
                        {/* Node */}
                        <div className="flex bg-white/5 border border-white/10 rounded-xl overflow-hidden shadow-lg h-12 backdrop-blur-md">
                          <div className="bg-blue-500/15 text-blue-400 font-mono font-bold px-3 py-3 border-r border-white/5 text-xs flex items-center justify-center min-w-[40px]">
                            {val}
                          </div>
                          <div className="bg-white/5 text-slate-400 font-mono text-[10px] px-3 py-3 flex items-center justify-center min-w-[50px] border-l border-white/5">
                            {isLast ? "NULL" : "addr_next"}
                          </div>
                        </div>

                        {/* Arrow */}
                        {!isLast && (
                          <div className="flex items-center text-slate-600 mx-1">
                            <div className="w-6 h-0.5 bg-slate-700" />
                            <ArrowRight className="w-3.5 h-3.5 -ml-1 text-slate-600" />
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <span className="text-slate-500 text-xs">No Nodes exist. Insert values below.</span>
                )}
              </div>
            )}

            {/* 5. MEMORY ALLOCATION STAGE */}
            {activeVisualizer === "memory" && (
              <div className="w-full max-w-lg space-y-4">
                <div className="text-xs text-slate-400 flex justify-between font-mono px-1">
                  <span>Memory Partition Layout</span>
                  <span>Free Partition Map</span>
                </div>
                
                <div className="space-y-3">
                  {memoryBlocks.map((block) => {
                    const isAllocated = block.occupied > 0;
                    const rem = block.size - block.occupied;
                    return (
                      <div 
                        key={block.id} 
                        className={`border rounded-xl p-3 flex justify-between items-center transition backdrop-blur-md ${
                          isAllocated 
                            ? "bg-purple-500/10 border-purple-500/20 text-purple-300" 
                            : "bg-white/5 border-white/5 text-slate-300"
                        }`}
                      >
                        <div className="space-y-1">
                          <span className="text-xs font-mono font-bold">BLOCK {block.id} ({block.size} KB)</span>
                          {isAllocated && (
                            <p className="text-[10px] text-purple-400">Allocated to {block.process}: {block.occupied} KB occupied ({rem} KB wasted fragment)</p>
                          )}
                        </div>

                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                          isAllocated 
                            ? "bg-purple-500/20 text-purple-400" 
                            : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        }`}>
                          {isAllocated ? "Occupied" : "Free"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          {/* Description Footer */}
          <div className="border-t border-white/5 pt-4 text-xs text-slate-400 font-light flex justify-between items-center font-mono">
            {activeVisualizer === "sort" && <span>Algorithm: Bubble Sort • Time complexity O(n²)</span>}
            {activeVisualizer === "queue" && <span>Queue structure FIFO (First In First Out) • Rear increments during enqueue, Front during dequeue.</span>}
            {activeVisualizer === "stack" && <span>Stack structure LIFO (Last In First Out) • TOP points to topmost element.</span>}
            {activeVisualizer === "linkedlist" && <span>Linked List dynamic references • Node memory allocated statically/dynamically.</span>}
            {activeVisualizer === "memory" && <span>Dynamic Memory Allocation • Handles internal fragmentation scenarios.</span>}
          </div>

        </div>

           {/* Right Side Pane: Operations Control & AI explanation action */}
        <div className="space-y-6">
          
          {/* Operations card depending on type */}
          <div className="glass-card p-5 rounded-3xl space-y-4">
            <h3 className="font-display font-bold text-sm text-slate-400 uppercase tracking-wider">Controller Pane</h3>
            
            {/* Sort Controls */}
            {activeVisualizer === "sort" && (
              <div className="space-y-4">
                <p className="text-xs text-slate-400">Trace Bubble Sort swaps recursively to see elements arrange themselves by size.</p>
                <div className="space-y-2">
                  <button 
                    onClick={triggerBubbleSortStep}
                    disabled={isSorted}
                    className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-white/5 disabled:text-slate-500 text-white font-semibold py-3 text-xs rounded-xl transition flex items-center justify-center space-x-2"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Perform Next Swap Step</span>
                  </button>
                  <button 
                    onClick={resetSortArray}
                    className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 font-semibold py-3 text-xs rounded-xl transition flex items-center justify-center space-x-2 backdrop-blur-md"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Array</span>
                  </button>
                </div>
              </div>
            )}

            {/* Queue Controls */}
            {activeVisualizer === "queue" && (
              <div className="space-y-4">
                <p className="text-xs text-slate-400">Enqueue items to the rear of the sequence, or Dequeue from the front pointer.</p>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Value to Enqueue</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 40"
                      value={queueInput}
                      onChange={(e) => setQueueInput(e.target.value)}
                      className="w-full glass-input rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <button 
                      onClick={handleEnqueue}
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 text-xs rounded-xl transition shadow-lg shadow-blue-500/25"
                    >
                      Enqueue (Add to Rear)
                    </button>
                    <button 
                      onClick={handleDequeue}
                      className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 font-semibold py-3 text-xs rounded-xl transition backdrop-blur-md"
                    >
                      Dequeue (Remove from Front)
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Stack Controls */}
            {activeVisualizer === "stack" && (
              <div className="space-y-4">
                <p className="text-xs text-slate-400">Push elements onto the stack container, or Pop from the topmost element.</p>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Value to Push</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 40"
                      value={stackInput}
                      onChange={(e) => setStackInput(e.target.value)}
                      className="w-full glass-input rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <button 
                      onClick={handlePush}
                      className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3 text-xs rounded-xl transition shadow-lg shadow-purple-500/25"
                    >
                      Push (Insert on Top)
                    </button>
                    <button 
                      onClick={handlePop}
                      className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 font-semibold py-3 text-xs rounded-xl transition backdrop-blur-md"
                    >
                      Pop (Remove from Top)
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Linked List Controls */}
            {activeVisualizer === "linkedlist" && (
              <div className="space-y-4">
                <p className="text-xs text-slate-400">Append new nodes dynamically to memory, or deallocate them.</p>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Node Data</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 40"
                      value={listInput}
                      onChange={(e) => setListInput(e.target.value)}
                      className="w-full glass-input rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <button 
                      onClick={addNodeToEnd}
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 text-xs rounded-xl transition shadow-lg shadow-blue-500/25"
                    >
                      Insert Node (at Tail)
                    </button>
                    <button 
                      onClick={deleteNodeFromStart}
                      className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 font-semibold py-3 text-xs rounded-xl transition backdrop-blur-md"
                    >
                      Delete Node (at Head)
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Memory controls */}
            {activeVisualizer === "memory" && (
              <div className="space-y-4">
                <p className="text-xs text-slate-400">Allocate memory partitions dynamically. Toggle algorithms to observe fragmentation effects.</p>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Requested Size (KB)</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 150"
                      value={requestSize}
                      onChange={(e) => setRequestSize(e.target.value)}
                      className="w-full glass-input rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Allocation Strategy</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["first", "best", "worst"] as const).map((policy) => (
                        <button
                          key={policy}
                          onClick={() => setAllocationPolicy(policy)}
                          className={`py-2 text-[10px] uppercase font-bold rounded-lg border transition ${
                            allocationPolicy === policy 
                              ? "bg-purple-600 border-purple-500 text-white shadow-md shadow-purple-500/25" 
                              : "bg-white/5 border border-white/5 text-slate-400 hover:border-white/10 hover:bg-white/10 backdrop-blur-md"
                          }`}
                        >
                          {policy} Fit
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <button 
                      onClick={handleAllocateMemory}
                      className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3 text-xs rounded-xl transition shadow-lg shadow-purple-500/25"
                    >
                      Allocate Partition Block
                    </button>
                    <button 
                      onClick={resetMemory}
                      className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 font-semibold py-3 text-xs rounded-xl transition backdrop-blur-md"
                    >
                      Reset Memory Map
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Quick Syllabus matching indicator */}
          <div className="glass-card p-5 rounded-3xl space-y-3 text-xs">
            <h4 className="font-display font-bold text-slate-400 uppercase tracking-wider text-[11px]">Syllabus Mapping</h4>
            <div className="p-3 bg-white/5 rounded-xl space-y-1 border border-white/5">
              {activeVisualizer === "sort" && (
                <>
                  <p className="text-slate-300 font-semibold">PCCST303 Module 4</p>
                  <p className="text-[10px] text-slate-500 leading-normal">Bubble Sort is requested in Data Structures Lab (PCCSL307) - Expt 13.</p>
                </>
              )}
              {activeVisualizer === "queue" && (
                <>
                  <p className="text-slate-300 font-semibold">PCCST303 Module 1</p>
                  <p className="text-[10px] text-slate-500 leading-normal">Covers Enqueue, Dequeue, Circular Queue, and overflow conditions.</p>
                </>
              )}
              {activeVisualizer === "stack" && (
                <>
                  <p className="text-slate-300 font-semibold">PCCST303 Module 1</p>
                  <p className="text-[10px] text-slate-500 leading-normal">Push and Pop stack frame traces, used heavily in compiler expression evaluations.</p>
                </>
              )}
              {activeVisualizer === "linkedlist" && (
                <>
                  <p className="text-slate-300 font-semibold">PCCST303 Module 2</p>
                  <p className="text-[10px] text-slate-500 leading-normal">Covers single, double, circular node list operations and pointer routing pointers.</p>
                </>
              )}
              {activeVisualizer === "memory" && (
                <>
                  <p className="text-slate-300 font-semibold">PCCST303 Module 2 / Operating Systems</p>
                  <p className="text-[10px] text-slate-500 leading-normal">Covers First-fit, Best-fit, and Worst-fit memory allocation schemes.</p>
                </>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
