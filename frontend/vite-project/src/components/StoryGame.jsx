import { useState, useEffect } from 'react';

function StoryGame({ story, onNewStory }) {
  const [currentNodeId, setCurrentNodeId] = useState(null);
  const [currentNode, setCurrentNode] = useState(null);
  const [options, setOptions] = useState([]);
  const [isEnding, setIsEnding] = useState(false);
  const [isWinningEnding, setIsWinningEnding] = useState(false);

  // Set the starting node whenever the story changes
  useEffect(() => {
    if (story && story.root_node) {
      setCurrentNodeId(story.root_node.id);
    } else {
      setCurrentNodeId(null);
      setCurrentNode(null);
      setOptions([]);
      setIsEnding(false);
      setIsWinningEnding(false);
    }
  }, [story]);

  // Load the current node's data whenever the id (or story) changes
  useEffect(() => {
    if (!currentNodeId || !story || !story.all_nodes) {
      setCurrentNode(null);
      return;
    }

    const node = story.all_nodes[currentNodeId];

    if (!node) {
      setCurrentNode(null);
      setOptions([]);
      setIsEnding(false);
      setIsWinningEnding(false);
      return;
    }

    setCurrentNode(node);
    setIsEnding(Boolean(node.is_ending));
    setIsWinningEnding(Boolean(node.is_winning_ending));
    setOptions(
      !node.is_ending && Array.isArray(node.options) ? node.options : []
    );
  }, [currentNodeId, story]);

  const chooseOption = (optionId) => {
    setCurrentNodeId(optionId);
  };

  const restartStory = () => {
    if (story && story.root_node) {
      setCurrentNodeId(story.root_node.id);
    }
  };

  if (!story) return null;

  return (
    <div className="story-game">
      <header className="story-header">
        <h2>{story.title}</h2>
      </header>

      <div className="story-content">
        {currentNode && (
          <div className="story-node">
            <p>{currentNode.content}</p>

            {isEnding ? (
              <div className="story-ending">
                <h3>{isWinningEnding ? 'Congratulations' : 'The End'}</h3>
                {isWinningEnding
                  ? 'You reached a winning ending'
                  : 'Your adventure has ended.'}
              </div>
            ) : (
              <div className="story-options">
                <h3>What will you do?</h3>
                <div className="options-list">
                  {options.map((option, index) => (
                    <button
                      key={option.node_id ?? index}
                      onClick={() => chooseOption(option.node_id)}
                      className="option-btn"
                    >
                      {option.text}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="story-controls">
          <button onClick={restartStory} className="reset-btn">
            Restart Story
          </button>

          {onNewStory && (
            <button onClick={onNewStory} className="new-story-btn">
              New Story
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default StoryGame;