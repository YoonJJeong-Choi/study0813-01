import React from 'react';

const BoardInsert = () => {
  return (
    <>
      <h1>게시판 등록</h1>
      <form>
        <input type='text' name='title' placeholder='title' />
        <input type='text' name='title' placeholder='content' />
        <input type='submit' value={'등록하기'} />
      </form>
    </>
  );
};

export default BoardInsert;
