import logo from '@/assets/logo.svg';
import { Button, Image, Typography } from 'antd';
import './index.css';

const HomeIndex = () => {
  return (
    <div className="App">
      <header className="App-header">
        <Image src={logo} className="App-logo" alt="logo"></Image>
        <Typography className='my-3 text-2xl text-white' >
          Edit <code className='text-red-700'>src/App.tsx</code> and save to reload.
        </Typography>
        <Button type='primary' size='large' onClick={() => window.location.href = 'https://reactjs.org'}>Learn React</Button>
      </header>
    </div>
  )

}

export default HomeIndex
