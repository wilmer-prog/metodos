// Variables globales
let datasetActual = generarDataset("aleatorio"); // Dataset inicial por defecto
let comparaciones = 0;
let intercambios = 0;

// Función para generar datasets en distintos estados
function generarDataset(tipo, tamaño = 1000) {
    if (tipo === "ordenado") {
        return Array.from({ length: tamaño }, (_, i) => i + 1);
    } else if (tipo === "aleatorio") {
        return Array.from({ length: tamaño }, () => Math.floor(Math.random() * 100));
    } else if (tipo === "inverso") {
        return Array.from({ length: tamaño }, (_, i) => tamaño - i);
    } else if (tipo === "repetidos") {
        return Array.from({ length: tamaño }, () => Math.floor(Math.random() * 10) * 10);
    }
    return [];
}

// Función para actualizar la tabla con los resultados
function actualizarVista(datasetOrdenado, tiempo) {
    document.getElementById("originalData").textContent = datasetActual.join(", ");
    document.getElementById("sortedData").textContent = datasetOrdenado.join(", ");
    document.getElementById("executionTime").textContent = `${tiempo.toFixed(3)} ms`;
    document.getElementById("comparisons").textContent = comparaciones;
    document.getElementById("swaps").textContent = intercambios;
    
    // Estimación sencilla del uso de memoria (bytes)
    // Suponiendo que cada número ocupa 4 bytes (32 bits)
    // Esta es una aproximación, ya que el uso real de memoria puede variar según el entorno
    // y la implementación de JavaScript.
    // En un entorno real, el uso de memoria puede ser más complejo de calcular.
    const memoriaEstimada = datasetOrdenado.length * 4; // 4 bytes por entero
    document.getElementById("memoryUsage").textContent = `~${memoriaEstimada} bytes`;
}

// Reseteo de contadores para cada algoritmo
function resetContadores() {
    comparaciones = 0;
    intercambios = 0;
}

// Ejecutar algoritmo con medición de tiempo
// Esta función se encarga de ejecutar el algoritmo de ordenamiento seleccionado
// y medir el tiempo que tarda en completarse. También actualiza la vista con los resultados
function ejecutarAlgoritmo(algoritmo, arr) {
    resetContadores();
    const startTime = performance.now();
    const resultado = algoritmo(arr);
    const endTime = performance.now();
    actualizarVista(resultado, endTime - startTime);
}

// Algoritmo Bubble Sort
function bubbleSort(arr) {
    const sortedArr = [...arr];
    const n = sortedArr.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            comparaciones++;
            if (sortedArr[j] > sortedArr[j + 1]) {
                [sortedArr[j], sortedArr[j + 1]] = [sortedArr[j + 1], sortedArr[j]];
                intercambios++;
            }
        }
    }
    
    return sortedArr;
}

// Algoritmo Selection Sort
function selectionSort(arr) {
    const sortedArr = [...arr];
    const n = sortedArr.length;

    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            comparaciones++;
            if (sortedArr[j] < sortedArr[minIdx]) {
                minIdx = j;
            }
        }
        if (minIdx !== i) {
            [sortedArr[i], sortedArr[minIdx]] = [sortedArr[minIdx], sortedArr[i]];
            intercambios++;
        }
    }
    
    return sortedArr;
}

// Algoritmo Insertion Sort
function insertionSort(arr) {
    const sortedArr = [...arr];
    const n = sortedArr.length;

    for (let i = 1; i < n; i++) {
        let key = sortedArr[i];
        let j = i - 1;
        
        comparaciones++;
        while (j >= 0 && sortedArr[j] > key) {
            sortedArr[j + 1] = sortedArr[j];
            j--;
            intercambios++;
            comparaciones++; // Comparación adicional en el bucle
        }
        sortedArr[j + 1] = key;
        if (j + 1 !== i) {
            intercambios++;
        }
    }
    
    return sortedArr;
}

// Merge Sort
function mergeSort(arr) {
    const sortedArr = [...arr];
    
    function merge(left, right) {
        let resultArray = [], leftIndex = 0, rightIndex = 0;
        
        while (leftIndex < left.length && rightIndex < right.length) {
            comparaciones++;
            if (left[leftIndex] < right[rightIndex]) {
                resultArray.push(left[leftIndex]);
                leftIndex++;
            } else {
                resultArray.push(right[rightIndex]);
                rightIndex++;
            }
            intercambios++;
        }
        
        return resultArray
                .concat(left.slice(leftIndex))
                .concat(right.slice(rightIndex));
    }
    
    function sort(array) {
        if (array.length <= 1) {
            return array;
        }
        
        const middle = Math.floor(array.length / 2);
        const left = array.slice(0, middle);
        const right = array.slice(middle);
        
        return merge(
            sort(left),
            sort(right)
        );
    }
    
    return sort(sortedArr);
}

// Quick Sort
function quickSort(arr) {
    const sortedArr = [...arr];
    
    function sort(array, low, high) {
        if (low < high) {
            let pi = partition(array, low, high);
            
            sort(array, low, pi - 1);
            sort(array, pi + 1, high);
        }
    }
    
    function partition(array, low, high) {
        let pivot = array[high];
        let i = low - 1;
        
        for (let j = low; j < high; j++) {
            comparaciones++;
            if (array[j] < pivot) {
                i++;
                [array[i], array[j]] = [array[j], array[i]];
                intercambios++;
            }
        }
        
        [array[i + 1], array[high]] = [array[high], array[i + 1]];
        intercambios++;
        
        return i + 1;
    }
    
    sort(sortedArr, 0, sortedArr.length - 1);
    return sortedArr;
}

// Heap Sort
function heapSort(arr) {
    const sortedArr = [...arr];
    const n = sortedArr.length;
    
    function heapify(array, n, i) {
        let largest = i;
        let left = 2 * i + 1;
        let right = 2 * i + 2;
        
        comparaciones++;
        if (left < n && array[left] > array[largest]) {
            largest = left;
        }
        
        comparaciones++;
        if (right < n && array[right] > array[largest]) {
            largest = right;
        }
        
        if (largest !== i) {
            [array[i], array[largest]] = [array[largest], array[i]];
            intercambios++;
            heapify(array, n, largest);
        }
    }
    
    // Construir el heap (reordenar el array)
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(sortedArr, n, i);
    }
    
    // Extraer elementos uno por uno del heap
    for (let i = n - 1; i > 0; i--) {
        [sortedArr[0], sortedArr[i]] = [sortedArr[i], sortedArr[0]];
        intercambios++;
        heapify(sortedArr, i, 0);
    }
    
    return sortedArr;
}

// Counting Sort
function countingSort(arr) {
    const sortedArr = [...arr];
    
    if (sortedArr.length === 0) {
        return sortedArr;
    }
    
    // Encontrar el valor máximo en el array
    const max = Math.max(...sortedArr);
    
    // Crear un array de conteo (inicializado a 0)
    const count = new Array(max + 1).fill(0);
    
    // Contar ocurrencias de cada elemento
    for (let i = 0; i < sortedArr.length; i++) {
        count[sortedArr[i]]++;
    }
    
    // Modificar el array de conteo
    for (let i = 1; i <= max; i++) {
        count[i] += count[i - 1];
    }
    
    // Crear array de salida
    const output = new Array(sortedArr.length);
    
    // Construir el array ordenado
    for (let i = sortedArr.length - 1; i >= 0; i--) {
        output[count[sortedArr[i]] - 1] = sortedArr[i];
        count[sortedArr[i]]--;
        intercambios++;
    }
    
    // Comparaciones aproximadas (ya que counting sort utiliza un enfoque diferente)
    comparaciones = sortedArr.length + max;
    
    return output;
}
// Función para cargar archivos CSV
// Esta función se encarga de cargar un archivo CSV y procesarlo
// para convertirlo en un array numérico que se pueda utilizar en los algoritmos de ordenamiento.
// Se utiliza un FileReader para leer el contenido del archivo y luego se procesa el texto
// para extraer los números. El resultado se muestra en la interfaz de usuario.
function cargarCSV() {
    const input = document.getElementById("csvInput");// Obtener el input del archivo CSV
    const file = input.files[0];// Obtener el primer archivo seleccionado
    const mensaje = document.getElementById("mensaje");// Obtener el elemento para mostrar mensajes

    if (!file) {
        mensaje.textContent = "⚠️ Por favor, selecciona un archivo CSV primero.";
        return;
    }

    const reader = new FileReader();
    reader.onload = function(event) {
        datasetActual = procesarCSV(event.target.result);
        document.getElementById("originalData").textContent = datasetActual.join(", ");
        mensaje.textContent = `Dataset cargado con ${datasetActual.length} elementos.`;
        mensaje.style.color = "green";//color para el mensaje exitoso
    };
    reader.readAsText(file);
}

// Función para procesar el CSV y convertirlo a array numérico
function procesarCSV(csvText) {
    return csvText
        .split(/[\n,;]/) // Separar por saltos de línea, comas o punto y coma
        .map(value => value.trim())// // Limpiar espacios en blanco
        .filter(value => !isNaN(value) && value !== "")// Filtrar valores no numéricos y vacíos
        .map(Number);// Convertir a números
}

// Función para limpiar resultados
function limpiarResultados() {
    document.getElementById("sortedData").textContent = "";
    document.getElementById("executionTime").textContent = "";
    document.getElementById("memoryUsage").textContent = "";
    document.getElementById("comparisons").textContent = "";
    document.getElementById("swaps").textContent = "";
}

// Función para generar dataset y actualizar vista
function generarYActualizarDataset(tipo) {
    datasetActual = generarDataset(tipo);
    document.getElementById("originalData").textContent = datasetActual.join(", ");
    limpiarResultados();
}

// Eventos para generar datasets
document.getElementById("ordenadoBtn").addEventListener("click", () => generarYActualizarDataset("ordenado"));
document.getElementById("aleatorioBtn").addEventListener("click", () => generarYActualizarDataset("aleatorio"));
document.getElementById("inversoBtn").addEventListener("click", () => generarYActualizarDataset("inverso"));
document.getElementById("repetidosBtn").addEventListener("click", () => generarYActualizarDataset("repetidos"));

// Eventos para ejecutar los algoritmos de ordenamiento
document.getElementById("bubbleSortBtn").addEventListener("click", () => ejecutarAlgoritmo(bubbleSort, datasetActual));
document.getElementById("selectionSortBtn").addEventListener("click", () => ejecutarAlgoritmo(selectionSort, datasetActual));
document.getElementById("insertionSortBtn").addEventListener("click", () => ejecutarAlgoritmo(insertionSort, datasetActual));
document.getElementById("mergeSortBtn").addEventListener("click", () => ejecutarAlgoritmo(mergeSort, datasetActual));
document.getElementById("quickSortBtn").addEventListener("click", () => ejecutarAlgoritmo(quickSort, datasetActual));
document.getElementById("heapSortBtn").addEventListener("click", () => ejecutarAlgoritmo(heapSort, datasetActual));
document.getElementById("countingSortBtn").addEventListener("click", () => ejecutarAlgoritmo(countingSort, datasetActual));

// Evento para cargar CSV
document.getElementById("loadCsvBtn").addEventListener("click", cargarCSV);

// Inicializar la vista con el dataset aleatorio por defecto
document.getElementById("originalData").textContent = datasetActual.join(", ");