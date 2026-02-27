import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { PLUGIN_ID } from '../../pluginId';

const Initializer = ({ setPlugin }) => {
  const ref = useRef(setPlugin);

  useEffect(() => {
    ref.current(PLUGIN_ID);
  }, []);

  return null;
};

Initializer.propTypes = {
  setPlugin: PropTypes.func.isRequired,
};

export default Initializer;
