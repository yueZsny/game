let boxAll = Array.from(document.querySelectorAll(".box"));
let notEmpty = 0;
let activeBox = null; // 当前激活的盒子

// 激活盒子函数
function activateBox(box) {
    // 移除之前激活盒子的样式
    if (activeBox) {
        activeBox.classList.remove('active');
    }

    // 激活新盒子
    if (box && box.dataset.value !== '0') {
        box.classList.add('active');
        activeBox = box;
    }
}

// 移除所有激活状态
function deactivateAllBoxes() {
    boxAll.forEach(box => {
        box.classList.remove('active');
    });
    activeBox = null;
}

function init() {
  notEmpty = 0;
  boxAll.forEach((box) => {
    let value = parseInt(box.dataset.value);
    box.innerHTML = "";
    box.innerHTML = value;
    let now = box.getAttribute("data-value");
    if (now != 0) {
      notEmpty++;
    }
    // 初始化时移除激活状态
    box.classList.remove('active');
  })
  activeBox = null; // 重置激活盒子
}

init();
console.log(boxAll);
// 初始随机盒子有数字
if (notEmpty < 2) {
  for (let i = 0; i < 2; i++) {
    randomEmptyBox();
  }
  // randomEmptyBox();
  // randomEmptyBox();

}

// 封装一下给空盒子随机赋值的函数。
function randomEmptyBox() {

  let randomNum = Math.random();
  let randomBoxNum = Math.floor(randomNum * 16) + 1;
  // let randomBox = boxAll[randomBoxNum - 1];
  let randomBox = boxAll.find((box) => findBox(box, randomBoxNum))
  let emptyBox = boxAll.filter((box) => {
    if (box.dataset.value == 0)
      return box;
  })
  const isEmpty = emptyBox.includes(randomBox);
  if (!isEmpty) {
    randomEmptyBox();
    return;
  } else {
    randomBox.setAttribute("data-value", 2);
  }

  init();
}

// 查找index是否符合条件
function findBox(a, index) {
  return parseInt(a.getAttribute("index")) === index;
}

// 剩余的空盒子
// let emptyBox = boxAll.filter((box) => {
//   if (box.dataset.value == 0)
//     return box;
// })

// 键盘事件
document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowUp":
      moveUp();
      break;
    case "ArrowDown":
      moveDown();
      break;
    case "ArrowLeft":
      moveLeft();
      break;
    case "ArrowRight":
      moveRight();
      break;
  }
})
// 向上移动
function moveUp() {
  deactivateAllBoxes(); // 先移除所有激活状态

  boxAll.forEach((box) => {
    let index = parseInt(box.getAttribute("index"));
    let value = parseInt(box.dataset.value);
    if (value == 0) {
      return;
    }
    if (index <= 4) {
      init();
      return;
    }

    let key = index % 4;
    if (key == 0) {
      key = 4;
    }
    let fuBox = boxAll.find((box) => findBox(box, key));
    let fuBoxValue = parseInt(fuBox.dataset.value);
    // 添加安全检查
    if (fuBox) {
      console.log("fuBox的index值1 ", fuBox.getAttribute("index"));
      if (fuBoxValue == value || fuBoxValue == 0) {
        console.log("11111111111")
        box.setAttribute("data-value", 0);
        if (fuBoxValue == 0) {
          fuBox.setAttribute("data-value", value);
          activateBox(fuBox); // 激活移动到的盒子
        } else {
          let num = parseInt(fuBoxValue * 2)
          fuBox.setAttribute("data-value", num);
          activateBox(fuBox); // 激活合并后的盒子
        }

      }
      else {
        console.log("222222222222222")
        checkValue(box, key, index, 1);

      }
    } else {
      console.log("没有找到对应的盒子，index:", index);
    }
  })
  init();
  randomEmptyBox();
}

// 向下移动
function moveDown() {
  deactivateAllBoxes(); // 先移除所有激活状态

  // 按列处理，从第3行开始向下移动
  for (let col = 1; col <= 4; col++) {
    for (let row = 3; row >= 1; row--) {
      let index = (row - 1) * 4 + col;
      let currentBox = boxAll.find(box => parseInt(box.getAttribute("index")) === index);
      if (!currentBox || parseInt(currentBox.dataset.value) === 0) continue;

      // 向下寻找可移动的位置
      for (let targetRow = row + 1; targetRow <= 4; targetRow++) {
        let targetIndex = (targetRow - 1) * 4 + col;
        let targetBox = boxAll.find(box => parseInt(box.getAttribute("index")) === targetIndex);

        if (targetBox) {
          let currentValue = parseInt(currentBox.dataset.value);
          let targetValue = parseInt(targetBox.dataset.value);

          if (targetValue === 0) {
            // 移动到空位置
            targetBox.setAttribute("data-value", currentValue);
            currentBox.setAttribute("data-value", 0);
            activateBox(targetBox); // 激活移动到的盒子
            currentBox = targetBox;  // 更新当前盒子引用
          } else if (targetValue === currentValue) {
            // 合并相同数字
            targetBox.setAttribute("data-value", targetValue + currentValue);
            currentBox.setAttribute("data-value", 0);
            activateBox(targetBox); // 激活合并后的盒子
            break;
          } else {
            // 无法移动，停止
            break;
          }
        }
      }
    }
  }
  init();
  randomEmptyBox();
}

// 向左移动
function moveLeft() {
  deactivateAllBoxes(); // 先移除所有激活状态

  // 按行处理，从第2列开始向左移动
  for (let row = 1; row <= 4; row++) {
    for (let col = 2; col <= 4; col++) {
      let index = (row - 1) * 4 + col;
      let currentBox = boxAll.find(box => parseInt(box.getAttribute("index")) === index);
      if (!currentBox || parseInt(currentBox.dataset.value) === 0) continue;

      // 向左寻找可移动的位置
      for (let targetCol = col - 1; targetCol >= 1; targetCol--) {
        let targetIndex = (row - 1) * 4 + targetCol;
        let targetBox = boxAll.find(box => parseInt(box.getAttribute("index")) === targetIndex);

        if (targetBox) {
          let currentValue = parseInt(currentBox.dataset.value);
          let targetValue = parseInt(targetBox.dataset.value);

          if (targetValue === 0) {
            // 移动到空位置
            targetBox.setAttribute("data-value", currentValue);
            currentBox.setAttribute("data-value", 0);
            activateBox(targetBox); // 激活移动到的盒子
            currentBox = targetBox;  // 更新当前盒子引用
          } else if (targetValue === currentValue) {
            // 合并相同数字
            targetBox.setAttribute("data-value", targetValue + currentValue);
            currentBox.setAttribute("data-value", 0);
            activateBox(targetBox); // 激活合并后的盒子
            break;
          } else {
            // 无法移动，停止
            break;
          }
        }
      }
    }
  }
  init();
  randomEmptyBox();
}

// 向右移动
function moveRight() {
  deactivateAllBoxes(); // 先移除所有激活状态

  // 按行处理，从第3列开始向右移动
  for (let row = 1; row <= 4; row++) {
    for (let col = 3; col >= 1; col--) {
      let index = (row - 1) * 4 + col;
      let currentBox = boxAll.find(box => parseInt(box.getAttribute("index")) === index);
      if (!currentBox || parseInt(currentBox.dataset.value) === 0) continue;

      // 向右寻找可移动的位置
      for (let targetCol = col + 1; targetCol <= 4; targetCol++) {
        let targetIndex = (row - 1) * 4 + targetCol;
        let targetBox = boxAll.find(box => parseInt(box.getAttribute("index")) === targetIndex);

        if (targetBox) {
          let currentValue = parseInt(currentBox.dataset.value);
          let targetValue = parseInt(targetBox.dataset.value);

          if (targetValue === 0) {
            // 移动到空位置
            targetBox.setAttribute("data-value", currentValue);
            currentBox.setAttribute("data-value", 0);
            activateBox(targetBox); // 激活移动到的盒子
            currentBox = targetBox;  // 更新当前盒子引用
          } else if (targetValue === currentValue) {
            // 合并相同数字
            targetBox.setAttribute("data-value", targetValue + currentValue);
            currentBox.setAttribute("data-value", 0);
            activateBox(targetBox); // 激活合并后的盒子
            break;
          } else {
            // 无法移动，停止
            break;
          }
        }
      }
    }
  }
  init();
  randomEmptyBox();
}


// 检测数值是否匹配
function checkValue(box, key, index, isUP) {
  // while (1) {
  if (isUP) {
    key = key + 4;
  }
  else {
    key = key - 4;
  }
  if (key >= index) {
    return;
  }
  let fuBox = boxAll.find((box) => findBox(box, key));
  let fuBoxValue = parseInt(fuBox.dataset.value);
  let value = parseInt(box.dataset.value);
  console.log("盒子的index值3 ", key);
  console.log("fuBox的index值2 ", fuBox.getAttribute("index"));
  if (fuBoxValue == value || fuBoxValue == 0) {
    let num = parseInt(fuBoxValue + value)
    fuBox.setAttribute("data-value", num);
    box.setAttribute("data-value", 0);
    return;
  }
  else {
    checkValue(box, key, index);
  }
  // }


}
// 添加鼠标点击激活功能
boxAll.forEach(box => {
    box.addEventListener('click', function() {
        if (parseInt(this.dataset.value) !== 0) {
            activateBox(this);
        }
    });
});

// 添加键盘快捷键激活功能
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        deactivateAllBoxes(); // 按ESC键取消激活
    }
});
