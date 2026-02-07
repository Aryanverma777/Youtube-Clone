import { Menu } from 'lucide-react';
import { useEffect } from 'react';
import { Search } from 'lucide-react';



type NavbarProps = {
  expanded: boolean;
  setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
};

const Navbar = ({ expanded, setExpanded }: NavbarProps) => {

  useEffect(() => {
    console.log(`Navbar component rendered ${expanded ? "Expanded" : "Collapsed"}`);
  }, [expanded]);

  return (
    <div className='bg-[#0f0f0f]/50
                      backdrop-blur-lg'>
      <nav className="fixed
                      top-0 
                      left-0 
                      w-full 
                      px-4 
                      py-4 
                      z-50
                      bg-[#0f0f0f]/50
                      backdrop-blur-lg">
        <div className="flex items-center gap-4 justify-between">
          <div className='flex items-center gap-4'>
          <button
            className="
              w-10 h-10 
              flex items-center justify-center
              rounded-full
              hover:bg-white/10
              transition
            "
            onClick={() => setExpanded(prev => !prev)}
          >
            <Menu size={24} color="white" />
          </button>

          <h1 className="text-white text-2xl font-bold">YouTube</h1>
          </div>
          <div className="flex items-center bg-[#202020] rounded-full w-96 overflow-hidden">
              <input
                  type="text"
                  placeholder="Search"
                  className="
                  flex-1
                  bg-transparent
                  text-white
                  px-4
                  py-2
                  outline-none
                  placeholder-gray-400
                  "
              />

              <button
                  className="
                  px-5
                  py-2
                  hover:bg-white/10
                  transition
                  "
              >
              <Search size={20} color="white" />
              </button>
          </div>


          <div className='flex align-right'>

          </div>


        </div>

      </nav>
      
    </div>
  );
};

export default Navbar;
