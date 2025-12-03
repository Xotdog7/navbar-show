import { FC } from 'react';
import navLink from '../public/navigationList.json';

const NavItem: FC<{ item: (typeof navLink)[0] }> = (props) => {
  if (
    props.item.multi &&
    Array.isArray(props.item.role) &&
    Array.isArray(props.item.generatePath)
  ) {
    return (
      <div>
        {props.item.title}
        <div className=' pl-3'>
          {props.item.role.map((role, index) => (
            <div key={props.item.generatePath[index]}>
              <a href={role}>{role}</a>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <a href={props.item.generatePath as string}>{props.item.title}</a>
    </div>
  );
};

function App() {
  return (
    <div>
      {navLink.map((item) => (
        <NavItem item={item} />
      ))}
    </div>
  );
}

export default App;
